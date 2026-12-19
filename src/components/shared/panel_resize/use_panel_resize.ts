import {
	type CSSProperties,
	type KeyboardEvent,
	type RefObject,
	useRef,
} from 'react';

import { getResizeKeyWidth } from '#components/shared/panel_resize/get_resize_key_width';
import type {
	PanelResizeControl,
	PanelResizeDefaults,
} from '#components/shared/panel_resize/panel_resize_props';
import type { PanelSide } from '#components/shared/panel_resize/panel_side';
import {
	clampPanelWidth,
	getNextPanelWidth,
	getPanelWidthBounds,
	type PanelWidthBounds,
} from '#components/shared/panel_resize/panel_width_bounds';
import { useRenderedWidth } from '#components/shared/panel_resize/use_rendered_width';
import {
	type ResizePointerHandlers,
	useResizePointer,
} from '#components/shared/panel_resize/use_resize_pointer';
import { useViewportWidth } from '#components/shared/panel_resize/use_viewport_width';

/** Below it a panel takes the screen, or nearly: there is nothing to resize. */
const MIN_RESIZABLE_VIEWPORT_PX = 640;

type UsePanelResizeParams = PanelResizeControl &
	Pick<PanelResizeDefaults, 'minWidth' | 'maxWidth'> & {
		side: PanelSide;
		panelRef: RefObject<HTMLElement | null>;
	};

export type PanelResizeHandleState = ResizePointerHandlers & {
	onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
	valueNow: number;
	bounds: PanelWidthBounds;
	isDragging: boolean;
	/** An element the handle renders to read the width of `size`. */
	defaultWidthRef: RefObject<HTMLDivElement | null>;
};

type PanelResize = {
	/** `undefined` when the width of `size` applies. */
	widthStyle: CSSProperties | undefined;
	isDragging: boolean;
	/** `true` under 640px of viewport width. */
	isNarrowViewport: boolean;
	/** `null` when the panel is not resizable. */
	handle: PanelResizeHandleState | null;
};

export function usePanelResize({
	side,
	width,
	onWidthChange,
	minWidth,
	maxWidth,
	panelRef,
}: Readonly<UsePanelResizeParams>): PanelResize {
	const isControlled = width !== undefined || onWidthChange !== undefined;
	const viewportWidth = useViewportWidth(isControlled);
	const bounds = getPanelWidthBounds({ minWidth, maxWidth, viewportWidth });
	const clampedWidth =
		width === undefined ? undefined : clampPanelWidth(width, bounds);
	const isNarrowViewport =
		viewportWidth !== null && viewportWidth < MIN_RESIZABLE_VIEWPORT_PX;
	const isResizable =
		onWidthChange !== undefined && viewportWidth !== null && !isNarrowViewport;
	const renderedWidth = useRenderedWidth(
		panelRef,
		isResizable && width === undefined
	);
	const defaultWidthRef = useRef<HTMLDivElement>(null);

	const getCurrentWidth = () =>
		clampedWidth ?? panelRef.current?.offsetWidth ?? bounds.min;

	const goToNextWidth = () => {
		const defaultWidth = defaultWidthRef.current?.offsetWidth ?? bounds.min;
		const currentWidth = clampedWidth ?? defaultWidth;
		onWidthChange?.(getNextPanelWidth({ currentWidth, defaultWidth, bounds }));
	};

	const { dragWidth, cancelClick, handlers } = useResizePointer({
		isEnabled: isResizable,
		side,
		bounds,
		panelRef,
		onDragEnd: (draggedWidth) => onWidthChange?.(draggedWidth),
		onGripClick: goToNextWidth,
		onReset: () => onWidthChange?.(undefined),
	});

	const onStepKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		const askedWidth = getResizeKeyWidth({
			event,
			side,
			currentWidth: getCurrentWidth(),
			bounds,
		});
		if (askedWidth === null) return;
		event.preventDefault();
		cancelClick();
		onWidthChange?.(askedWidth);
	};

	const onResetKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (event.key !== 'Enter') return false;
		event.preventDefault();
		cancelClick();
		if (!event.repeat) onWidthChange?.(undefined);
		return true;
	};

	const shownWidth = dragWidth ?? clampedWidth;
	const isDragging = dragWidth !== null;

	return {
		widthStyle:
			shownWidth === undefined ? undefined : { width: `${shownWidth}px` },
		isDragging,
		isNarrowViewport,
		handle: isResizable
			? {
					...handlers,
					onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
						if (!onResetKeyDown(event)) onStepKeyDown(event);
					},
					valueNow: Math.round(
						clampPanelWidth(shownWidth ?? renderedWidth, bounds)
					),
					bounds,
					isDragging,
					defaultWidthRef,
				}
			: null,
	};
}
