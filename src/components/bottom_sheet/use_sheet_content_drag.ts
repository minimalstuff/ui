import { type RefObject, useEffect, useLayoutEffect, useRef } from 'react';

import { isSheetDragExcluded } from '#components/bottom_sheet/is_sheet_drag_excluded';
import { type SheetDragCore } from '#components/bottom_sheet/use_sheet_drag_core';

const RECOGNITION_SLOP_PX = 8;
const SWALLOW_CLICK_WINDOW_MS = 400;

type TouchGesture =
	| { phase: 'idle' | 'ignored' | 'dragging' }
	| {
			phase: 'pending';
			startX: number;
			startY: number;
			canDragDown: boolean;
			canDragUp: boolean;
			isFromBody: boolean;
	  };

interface UseSheetContentDragInput {
	dialogRef: RefObject<HTMLDivElement | null>;
	/** The sheet's scrolling body: a drag only starts while it is scrolled to the top. */
	bodyRef: RefObject<HTMLDivElement | null>;
	/** The pinned footer, which never starts a drag. */
	footerSlot: HTMLDivElement | null;
	core: SheetDragCore;
	/** Whether a downward drag may close (or collapse) the sheet; `false` for a sheet that is not dismissible. */
	canDragDown: boolean;
	/** Whether an upward drag from the header may expand the sheet. */
	canDragUp: boolean;
}

/**
 * @internal lets a touch user drag the sheet from its header and body. The
 * drag is recognised, once and for the whole gesture, on the first move past
 * the slop and when the move is vertical-dominant: downward only while the
 * body is scrolled to the top, upward (to expand) only from the header, so an
 * upward move in the body stays a scroll. Anything else is left to the browser, and
 * `touchmove` is only default-prevented once the drag is recognised. Native
 * listeners on the dialog, never React handlers, so the touches of a nested
 * sheet (a React-tree child, a DOM sibling) never reach its parent. The click
 * the browser may still send after a drag is swallowed.
 */
export function useSheetContentDrag({
	dialogRef,
	bodyRef,
	footerSlot,
	core,
	canDragDown,
	canDragUp,
}: Readonly<UseSheetContentDragInput>): void {
	const coreRef = useRef(core);
	const footerSlotRef = useRef(footerSlot);
	const canDragDownRef = useRef(canDragDown);
	const canDragUpRef = useRef(canDragUp);
	const gestureRef = useRef<TouchGesture>({ phase: 'idle' });
	const isClickSwallowedRef = useRef(false);

	useLayoutEffect(() => {
		coreRef.current = core;
		footerSlotRef.current = footerSlot;
		canDragDownRef.current = canDragDown;
		canDragUpRef.current = canDragUp;
	});

	useEffect(() => {
		const dialog = dialogRef.current;
		if (dialog === null) return;
		let swallowTimeoutId: ReturnType<typeof setTimeout> | undefined;

		const isAtTop = () => (bodyRef.current?.scrollTop ?? 0) <= 0;

		const isInFooter = (target: EventTarget | null) =>
			target instanceof Node &&
			footerSlotRef.current?.contains(target) === true;

		const isInHeader = (target: EventTarget | null) =>
			target instanceof Node &&
			dialog.contains(target) &&
			!bodyRef.current?.contains(target) &&
			!isInFooter(target);

		const createPendingGesture = (event: TouchEvent): TouchGesture => {
			const touch = event.touches[0];
			const boundaries = [dialog, bodyRef.current].filter(
				(element) => element !== null
			);
			const isFromBody = !isInHeader(event.target);
			const canDragDown = canDragDownRef.current && (!isFromBody || isAtTop());
			const canDragUp = canDragUpRef.current && isInHeader(event.target);
			const isExcluded =
				event.touches.length !== 1 ||
				isInFooter(event.target) ||
				isSheetDragExcluded(event.target, boundaries);
			if (isExcluded || !(canDragDown || canDragUp))
				return { phase: 'ignored' };
			return {
				phase: 'pending',
				startX: touch.clientX,
				startY: touch.clientY,
				canDragDown,
				canDragUp,
				isFromBody,
			};
		};

		const abandonGesture = () => {
			const wasDragging = gestureRef.current.phase === 'dragging';
			gestureRef.current = { phase: 'ignored' };
			if (wasDragging) coreRef.current.cancel();
		};

		const handleTouchStart = (event: TouchEvent) => {
			clearTimeout(swallowTimeoutId);
			isClickSwallowedRef.current = false;
			if (event.touches.length !== 1) {
				abandonGesture();
				return;
			}
			gestureRef.current = createPendingGesture(event);
		};

		const recognise = (
			gesture: TouchGesture & { phase: 'pending' },
			touch: Touch
		) => {
			const deltaX = touch.clientX - gesture.startX;
			const deltaY = touch.clientY - gesture.startY;
			if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) <= RECOGNITION_SLOP_PX) {
				return;
			}
			const isVertical = Math.abs(deltaY) > Math.abs(deltaX);
			const direction = deltaY > 0 ? 'down' : 'up';
			const isAllowed =
				direction === 'down'
					? gesture.canDragDown && (!gesture.isFromBody || isAtTop())
					: gesture.canDragUp;
			if (!isVertical || !isAllowed) {
				gestureRef.current = { phase: 'ignored' };
				return;
			}
			gestureRef.current = { phase: 'dragging' };
			coreRef.current.begin(gesture.startY, direction);
		};

		const handleTouchMove = (event: TouchEvent) => {
			if (event.touches.length !== 1) {
				abandonGesture();
				return;
			}
			const touch = event.touches[0];
			const gesture = gestureRef.current;
			if (gesture.phase === 'pending') recognise(gesture, touch);
			if (gestureRef.current.phase !== 'dragging') return;
			if (event.cancelable) event.preventDefault();
			coreRef.current.track(touch.clientY);
		};

		const handleTouchEnd = (event: TouchEvent) => {
			const wasDragging = gestureRef.current.phase === 'dragging';
			gestureRef.current = { phase: 'idle' };
			if (!wasDragging) return;
			coreRef.current.release(event.changedTouches[0].clientY);
			coreRef.current.consumeWasDragged();
			isClickSwallowedRef.current = true;
			swallowTimeoutId = setTimeout(() => {
				isClickSwallowedRef.current = false;
			}, SWALLOW_CLICK_WINDOW_MS);
		};

		const handleTouchCancel = () => {
			const wasDragging = gestureRef.current.phase === 'dragging';
			gestureRef.current = { phase: 'idle' };
			if (wasDragging) coreRef.current.cancel();
		};

		const handleClickCapture = (event: MouseEvent) => {
			if (!isClickSwallowedRef.current) return;
			isClickSwallowedRef.current = false;
			event.stopPropagation();
			event.preventDefault();
		};

		dialog.addEventListener('touchstart', handleTouchStart, { passive: true });
		dialog.addEventListener('touchmove', handleTouchMove, { passive: false });
		dialog.addEventListener('touchend', handleTouchEnd);
		dialog.addEventListener('touchcancel', handleTouchCancel);
		dialog.addEventListener('click', handleClickCapture, true);
		return () => {
			clearTimeout(swallowTimeoutId);
			dialog.removeEventListener('touchstart', handleTouchStart);
			dialog.removeEventListener('touchmove', handleTouchMove);
			dialog.removeEventListener('touchend', handleTouchEnd);
			dialog.removeEventListener('touchcancel', handleTouchCancel);
			dialog.removeEventListener('click', handleClickCapture, true);
		};
	}, [dialogRef, bodyRef]);
}
