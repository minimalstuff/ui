import { type RefObject, useEffect, useLayoutEffect, useRef } from 'react';

import { isSheetDragExcluded } from '#components/bottom_sheet/is_sheet_drag_excluded';
import { type SheetDragCore } from '#components/bottom_sheet/use_sheet_drag_core';

const RECOGNITION_SLOP_PX = 8;
const SWALLOW_CLICK_WINDOW_MS = 400;

type TouchGesture =
	| { phase: 'idle' | 'ignored' | 'dragging' }
	| { phase: 'pending'; startX: number; startY: number };

interface UseSheetContentDragInput {
	dialogRef: RefObject<HTMLDivElement | null>;
	/** The sheet's scrolling body: a drag only starts while it is scrolled to the top. */
	bodyRef: RefObject<HTMLDivElement | null>;
	/** The pinned footer, which never starts a drag. */
	footerSlot: HTMLDivElement | null;
	core: SheetDragCore;
	/** `false` leaves every touch to the browser (a sheet that is not dismissible). */
	isEnabled: boolean;
}

/**
 * @internal lets a touch user drag the sheet down from its header and body.
 * The drag is recognised, once and for the whole gesture, on the first move
 * past the slop: only when the body is scrolled to the top and the move is
 * downward and vertical-dominant. Anything else is left to the browser, and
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
	isEnabled,
}: Readonly<UseSheetContentDragInput>): void {
	const coreRef = useRef(core);
	const footerSlotRef = useRef(footerSlot);
	const gestureRef = useRef<TouchGesture>({ phase: 'idle' });
	const isClickSwallowedRef = useRef(false);

	useLayoutEffect(() => {
		coreRef.current = core;
		footerSlotRef.current = footerSlot;
	});

	useEffect(() => {
		const dialog = dialogRef.current;
		if (dialog === null || !isEnabled) return;
		let swallowTimeoutId: ReturnType<typeof setTimeout> | undefined;

		const isAtTop = () => (bodyRef.current?.scrollTop ?? 0) <= 0;

		const isEligibleStart = (event: TouchEvent) => {
			const footer = footerSlotRef.current;
			const boundaries = [dialog, bodyRef.current].filter(
				(element) => element !== null
			);
			return (
				event.touches.length === 1 &&
				isAtTop() &&
				!(event.target instanceof Node && footer?.contains(event.target)) &&
				!isSheetDragExcluded(event.target, boundaries)
			);
		};

		const handleTouchStart = (event: TouchEvent) => {
			clearTimeout(swallowTimeoutId);
			isClickSwallowedRef.current = false;
			const touch = event.touches[0];
			gestureRef.current = isEligibleStart(event)
				? { phase: 'pending', startX: touch.clientX, startY: touch.clientY }
				: { phase: 'ignored' };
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
			const isDownwardDrag =
				deltaY > 0 && Math.abs(deltaY) > Math.abs(deltaX) && isAtTop();
			if (!isDownwardDrag) {
				gestureRef.current = { phase: 'ignored' };
				return;
			}
			gestureRef.current = { phase: 'dragging' };
			coreRef.current.begin(gesture.startY);
		};

		const handleTouchMove = (event: TouchEvent) => {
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
	}, [dialogRef, bodyRef, isEnabled]);
}
