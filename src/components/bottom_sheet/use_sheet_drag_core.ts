import { type RefObject, useEffect, useLayoutEffect, useRef } from 'react';

import {
	appendRecentSample,
	getDownwardVelocity,
	shouldCloseSheet,
	shouldExpandSheet,
	type PointerSample,
} from '#components/bottom_sheet/sheet_drag_decision';

const DRAG_SLOP_PX = 6;
const CLOSE_CONFIRMATION_MS = 100;
const DRAG_OFFSET_PROPERTY = '--ms-sheet-drag-offset';
const DRAG_HEIGHT_PROPERTY = '--ms-sheet-drag-height';
const KEYBOARD_INSET_PROPERTY = '--ms-keyboard-inset';
const DRAGGING_ATTRIBUTE = 'data-dragging';
const GROWING_VALUE = 'grow';

export type SheetDragDirection = 'down' | 'up';

interface Gesture {
	startY: number;
	panelHeight: number;
	fullHeight: number;
	direction: SheetDragDirection | undefined;
	samples: PointerSample[];
	isDragging: boolean;
}

interface UseSheetDragCoreInput {
	dialogRef: RefObject<HTMLDivElement | null>;
	isEnded: boolean;
	/** The full-screen state: a change ends any gesture still in flight, so an expansion keeps the finger's height until the expanded one applies, in the same frame. */
	isExpanded: boolean;
	/** Whether an upward drag may expand the sheet (`expandable` and not expanded yet). Without it an upward drag does nothing. */
	canExpand: boolean;
	/** Expands the sheet after an upward release past the threshold. */
	onExpand: () => void;
	/** Asks to close (or collapse) the sheet after a release past the threshold; returns `true` when the sheet is closing, `false` when it stays (a guard refused, or it only collapsed). */
	onRelease: () => boolean;
	/** Turning `true` abandons the gesture in flight: the layout it was dragging is gone. */
	isDragDisabled: boolean;
}

export interface SheetDragCore {
	/** `direction` is left out when the first move decides it (the handle). */
	begin: (clientY: number, direction?: SheetDragDirection) => void;
	track: (clientY: number) => void;
	release: (clientY: number) => void;
	cancel: () => void;
	/** `true` once when a drag happened since the last call: the click that follows a drag is not a tap. */
	consumeWasDragged: () => boolean;
}

/**
 * @internal the drag logic shared by the handle (pointer events) and the
 * header and body (touch events). A downward drag writes its offset straight
 * to the panel as `--ms-sheet-drag-offset` next to a `data-dragging`
 * attribute, with no React state; an upward drag, only when the sheet can
 * expand, writes the grown height as `--ms-sheet-drag-height` and sets
 * `data-dragging="grow"`. Both exist only while a gesture is in flight, so
 * the open panel at rest carries no `translate`. A release that closes keeps
 * them until the dialog ends, so the exit slides on from the finger, and a
 * release that expands keeps them until the expanded state applies, so the
 * height transition finishes the move; any other release springs back.
 */
export function useSheetDragCore({
	dialogRef,
	isEnded,
	isExpanded,
	canExpand,
	onExpand,
	onRelease,
	isDragDisabled,
}: Readonly<UseSheetDragCoreInput>): SheetDragCore {
	const gestureRef = useRef<Gesture | null>(null);
	const wasDraggedRef = useRef(false);
	const closeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
		undefined
	);
	const onReleaseRef = useRef(onRelease);
	const isEndedRef = useRef(isEnded);
	const canExpandRef = useRef(canExpand);
	const onExpandRef = useRef(onExpand);

	useLayoutEffect(() => {
		onReleaseRef.current = onRelease;
		isEndedRef.current = isEnded;
		canExpandRef.current = canExpand;
		onExpandRef.current = onExpand;
	});

	const springBack = () => {
		dialogRef.current?.removeAttribute(DRAGGING_ATTRIBUTE);
		dialogRef.current?.style.removeProperty(DRAG_OFFSET_PROPERTY);
		dialogRef.current?.style.removeProperty(DRAG_HEIGHT_PROPERTY);
	};

	useLayoutEffect(() => {
		clearTimeout(closeTimerRef.current);
		springBack();
		// oxlint-disable-next-line react-hooks/exhaustive-deps -- springBack only reads refs
	}, [isEnded, isExpanded]);

	useEffect(() => () => clearTimeout(closeTimerRef.current), []);

	useLayoutEffect(() => {
		if (!isDragDisabled) return;
		gestureRef.current = null;
		clearTimeout(closeTimerRef.current);
		springBack();
		// oxlint-disable-next-line react-hooks/exhaustive-deps -- springBack only reads refs
	}, [isDragDisabled]);

	const begin = (clientY: number, direction?: SheetDragDirection) => {
		const dialog = dialogRef.current;
		if (dialog === null) return;
		wasDraggedRef.current = false;
		clearTimeout(closeTimerRef.current);
		const keyboardInset =
			Number.parseFloat(
				dialog.style.getPropertyValue(KEYBOARD_INSET_PROPERTY)
			) || 0;
		gestureRef.current = {
			startY: clientY,
			panelHeight: dialog.getBoundingClientRect().height,
			fullHeight: window.innerHeight - keyboardInset,
			direction,
			samples: [{ y: clientY, time: performance.now() }],
			isDragging: false,
		};
	};

	const getGrowth = (gesture: Readonly<Gesture>, clientY: number) => {
		const room = Math.max(0, gesture.fullHeight - gesture.panelHeight);
		return Math.min(room, Math.max(0, gesture.startY - clientY));
	};

	const startDragging = (
		gesture: Gesture,
		dialog: HTMLElement,
		distance: number
	) => {
		const direction = gesture.direction ?? (distance > 0 ? 'down' : 'up');
		wasDraggedRef.current = true;
		if (direction === 'up' && !canExpandRef.current) {
			gestureRef.current = null;
			return;
		}
		gesture.direction = direction;
		gesture.isDragging = true;
		dialog.setAttribute(
			DRAGGING_ATTRIBUTE,
			direction === 'up' ? GROWING_VALUE : ''
		);
	};

	const track = (clientY: number) => {
		const gesture = gestureRef.current;
		const dialog = dialogRef.current;
		if (gesture === null || dialog === null) return;
		gesture.samples = appendRecentSample(gesture.samples, {
			y: clientY,
			time: performance.now(),
		});
		const distance = clientY - gesture.startY;
		if (!gesture.isDragging && Math.abs(distance) > DRAG_SLOP_PX) {
			startDragging(gesture, dialog, distance);
		}
		if (!gesture.isDragging) return;
		if (gesture.direction === 'up') {
			dialog.style.setProperty(
				DRAG_HEIGHT_PROPERTY,
				`${gesture.panelHeight + getGrowth(gesture, clientY)}px`
			);
			return;
		}
		dialog.style.setProperty(
			DRAG_OFFSET_PROPERTY,
			`${Math.max(0, distance)}px`
		);
	};

	const requestClose = () => {
		if (!onReleaseRef.current()) {
			springBack();
			return;
		}
		closeTimerRef.current = setTimeout(() => {
			if (!isEndedRef.current) springBack();
		}, CLOSE_CONFIRMATION_MS);
	};

	const releaseUpward = (gesture: Readonly<Gesture>, clientY: number) => {
		const samples = appendRecentSample(gesture.samples, {
			y: clientY,
			time: performance.now(),
		});
		const isPastThreshold = shouldExpandSheet({
			growth: getGrowth(gesture, clientY),
			currentHeight: gesture.panelHeight,
			fullHeight: gesture.fullHeight,
			upwardVelocity: -getDownwardVelocity(samples),
		});
		if (isPastThreshold) onExpandRef.current();
		else springBack();
	};

	const releaseDownward = (gesture: Readonly<Gesture>, clientY: number) => {
		const samples = appendRecentSample(gesture.samples, {
			y: clientY,
			time: performance.now(),
		});
		const isPastThreshold = shouldCloseSheet({
			distance: Math.max(0, clientY - gesture.startY),
			panelHeight: gesture.panelHeight,
			velocity: getDownwardVelocity(samples),
		});
		if (isPastThreshold) requestClose();
		else springBack();
	};

	const release = (clientY: number) => {
		const gesture = gestureRef.current;
		gestureRef.current = null;
		if (gesture === null || !gesture.isDragging) return;
		if (gesture.direction === 'up') releaseUpward(gesture, clientY);
		else releaseDownward(gesture, clientY);
	};

	const cancel = () => {
		wasDraggedRef.current = false;
		const gesture = gestureRef.current;
		gestureRef.current = null;
		if (gesture?.isDragging) springBack();
	};

	const consumeWasDragged = () => {
		const wasDragged = wasDraggedRef.current;
		wasDraggedRef.current = false;
		return wasDragged;
	};

	return { begin, track, release, cancel, consumeWasDragged };
}
