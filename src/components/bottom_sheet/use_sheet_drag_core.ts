import { type RefObject, useEffect, useLayoutEffect, useRef } from 'react';

import {
	appendRecentSample,
	getDownwardVelocity,
	shouldCloseSheet,
	type PointerSample,
} from '#components/bottom_sheet/sheet_drag_decision';

const DRAG_SLOP_PX = 6;
const CLOSE_CONFIRMATION_MS = 100;
const DRAG_OFFSET_PROPERTY = '--ms-sheet-drag-offset';
const DRAGGING_ATTRIBUTE = 'data-dragging';

interface Gesture {
	startY: number;
	panelHeight: number;
	samples: PointerSample[];
	isDragging: boolean;
}

interface UseSheetDragCoreInput {
	dialogRef: RefObject<HTMLDivElement | null>;
	isEnded: boolean;
	/** Asks to close (or collapse) the sheet after a release past the threshold; returns `true` when the sheet is closing, `false` when it stays (a guard refused, or it only collapsed). */
	onRelease: () => boolean;
}

export interface SheetDragCore {
	begin: (clientY: number) => void;
	track: (clientY: number) => void;
	release: (clientY: number) => void;
	cancel: () => void;
	/** `true` once when a drag happened since the last call: the click that follows a drag is not a tap. */
	consumeWasDragged: () => boolean;
}

/**
 * @internal the drag-down logic shared by the handle (pointer events) and the
 * content (touch events). The offset is written straight to the panel as
 * `--ms-sheet-drag-offset` next to a `data-dragging` attribute, with no React
 * state; both exist only while a gesture is in flight, so the open panel at
 * rest carries no `translate`. A release that closes keeps them until the
 * dialog ends, so the exit slides on from the finger; any other release
 * springs back.
 */
export function useSheetDragCore({
	dialogRef,
	isEnded,
	onRelease,
}: Readonly<UseSheetDragCoreInput>): SheetDragCore {
	const gestureRef = useRef<Gesture | null>(null);
	const wasDraggedRef = useRef(false);
	const closeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
		undefined
	);
	const onReleaseRef = useRef(onRelease);
	const isEndedRef = useRef(isEnded);

	useLayoutEffect(() => {
		onReleaseRef.current = onRelease;
		isEndedRef.current = isEnded;
	});

	const springBack = () => {
		dialogRef.current?.removeAttribute(DRAGGING_ATTRIBUTE);
		dialogRef.current?.style.removeProperty(DRAG_OFFSET_PROPERTY);
	};

	useLayoutEffect(() => {
		clearTimeout(closeTimerRef.current);
		springBack();
		// oxlint-disable-next-line react-hooks/exhaustive-deps -- springBack only reads refs
	}, [isEnded]);

	useEffect(() => () => clearTimeout(closeTimerRef.current), []);

	const begin = (clientY: number) => {
		const dialog = dialogRef.current;
		if (dialog === null) return;
		wasDraggedRef.current = false;
		clearTimeout(closeTimerRef.current);
		gestureRef.current = {
			startY: clientY,
			panelHeight: dialog.getBoundingClientRect().height,
			samples: [{ y: clientY, time: performance.now() }],
			isDragging: false,
		};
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
			gesture.isDragging = true;
			wasDraggedRef.current = true;
			dialog.setAttribute(DRAGGING_ATTRIBUTE, '');
		}
		if (!gesture.isDragging) return;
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

	const release = (clientY: number) => {
		const gesture = gestureRef.current;
		gestureRef.current = null;
		if (gesture === null || !gesture.isDragging) return;
		const velocity = getDownwardVelocity(
			appendRecentSample(gesture.samples, {
				y: clientY,
				time: performance.now(),
			})
		);
		const distance = Math.max(0, clientY - gesture.startY);
		const isPastThreshold = shouldCloseSheet({
			distance,
			panelHeight: gesture.panelHeight,
			velocity,
		});
		if (isPastThreshold) requestClose();
		else springBack();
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
