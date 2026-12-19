import {
	type MouseEvent,
	type PointerEvent,
	type RefObject,
	useRef,
	useState,
} from 'react';

import type { PanelSide } from '#components/shared/panel_resize/panel_side';
import {
	clampPanelWidth,
	type PanelWidthBounds,
} from '#components/shared/panel_resize/panel_width_bounds';
import { useDelayedAction } from '#components/shared/panel_resize/use_delayed_action';

/** A pointer that moves further than this is dragging, never clicking. */
const DRAG_THRESHOLD_PX = 3;
/** How long a click on the grip waits for a second one before acting. */
const CLICK_DELAY_MS = 250;

type Press = {
	pointerId: number;
	startX: number;
	startWidth: number;
};

type UseResizePointerParams = {
	/** `false` once the handle is gone: a drag it was running is forgotten. */
	isEnabled: boolean;
	side: PanelSide;
	bounds: PanelWidthBounds;
	panelRef: RefObject<HTMLElement | null>;
	onDragEnd: (width: number) => void;
	onGripClick: () => void;
	onReset: () => void;
};

export type ResizePointerHandlers = {
	onPointerDown: (event: PointerEvent<HTMLElement>) => void;
	onPointerMove: (event: PointerEvent<HTMLElement>) => void;
	onPointerUp: (event: PointerEvent<HTMLElement>) => void;
	onPointerCancel: () => void;
	onLostPointerCapture: () => void;
	onClick: (event: MouseEvent<HTMLElement>) => void;
	onDoubleClick: () => void;
};

type ResizePointer = {
	/** The width under the pointer during a drag, `null` otherwise. */
	dragWidth: number | null;
	cancelClick: () => void;
	handlers: ResizePointerHandlers;
};

export function useResizePointer({
	isEnabled,
	side,
	bounds,
	panelRef,
	onDragEnd,
	onGripClick,
	onReset,
}: Readonly<UseResizePointerParams>): ResizePointer {
	const [dragWidth, setDragWidth] = useState<number | null>(null);
	const pressRef = useRef<Press | null>(null);
	const hasDraggedRef = useRef(false);
	const isGripPressedRef = useRef(false);
	const wasClickPendingRef = useRef(false);
	const click = useDelayedAction(onGripClick, CLICK_DELAY_MS);
	if (!isEnabled && dragWidth !== null) setDragWidth(null);

	const getDraggedWidth = (press: Press, clientX: number): number => {
		const travel = clientX - press.startX;
		const growth = side === 'right' ? -travel : travel;
		return clampPanelWidth(press.startWidth + growth, bounds);
	};

	const endPress = () => {
		pressRef.current = null;
		setDragWidth(null);
	};

	const onPointerDown = (event: PointerEvent<HTMLElement>) => {
		if (event.button !== 0 || !event.isPrimary) return;
		// Keeps the drag from selecting text; focus then has to be moved by hand.
		event.preventDefault();
		event.currentTarget.focus({ preventScroll: true });
		event.currentTarget.setPointerCapture(event.pointerId);
		hasDraggedRef.current = false;
		// A press held past the delay must not let the previous click act under it.
		wasClickPendingRef.current = click.isPending;
		click.cancel();
		isGripPressedRef.current =
			event.target instanceof Element &&
			event.target.closest('[data-resize-grip]') !== null;
		pressRef.current = {
			pointerId: event.pointerId,
			startX: event.clientX,
			startWidth: panelRef.current?.offsetWidth ?? bounds.min,
		};
	};

	const onPointerMove = (event: PointerEvent<HTMLElement>) => {
		const press = pressRef.current;
		if (!press || press.pointerId !== event.pointerId) return;
		// The release can go unseen, when the handle is replaced mid-press.
		if ((event.buttons & 1) === 0) {
			endPress();
			return;
		}
		const isStillClick =
			!hasDraggedRef.current &&
			Math.abs(event.clientX - press.startX) <= DRAG_THRESHOLD_PX;
		if (isStillClick) return;
		hasDraggedRef.current = true;
		click.cancel();
		setDragWidth(getDraggedWidth(press, event.clientX));
	};

	const onPointerUp = (event: PointerEvent<HTMLElement>) => {
		const press = pressRef.current;
		if (!press || press.pointerId !== event.pointerId) return;
		endPress();
		if (hasDraggedRef.current) onDragEnd(getDraggedWidth(press, event.clientX));
	};

	const onClick = (event: MouseEvent<HTMLElement>) => {
		if (hasDraggedRef.current || !isGripPressedRef.current) return;
		if (wasClickPendingRef.current || event.detail > 1) return;
		click.schedule();
	};

	const onDoubleClick = () => {
		if (hasDraggedRef.current) return;
		click.cancel();
		onReset();
	};

	return {
		dragWidth,
		cancelClick: click.cancel,
		handlers: {
			onPointerDown,
			onPointerMove,
			onPointerUp,
			onPointerCancel: endPress,
			onLostPointerCapture: endPress,
			onClick,
			onDoubleClick,
		},
	};
}
