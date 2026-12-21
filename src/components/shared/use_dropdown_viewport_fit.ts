import { autoUpdate } from '@floating-ui/react-dom';
import { type RefObject, useLayoutEffect, useRef } from 'react';

import { placeDropdownLayer } from '#components/shared/dropdown_layer';
import { readVisibleRange } from '#components/shared/dropdown_visible_range';

const VIEWPORT_GUTTER = 8;
const MIN_PANEL_HEIGHT = 96;

type PanelFit = {
	left: string;
	maxWidth: string;
	minWidth: string;
	top: string;
	bottom: string;
	marginTop: string;
	marginBottom: string;
	maxHeight: string;
};

type PanelGeometry = {
	left: number;
	width: number;
	offsetLeft: number;
	viewportWidth: number;
	top: number;
	height: number;
	anchorTop: number;
	margin: number;
	visibleTop: number;
	visibleBottom: number;
};

const NO_FIT: PanelFit = {
	left: '',
	maxWidth: '',
	minWidth: '',
	top: '',
	bottom: '',
	marginTop: '',
	marginBottom: '',
	maxHeight: '',
};

const FIT_PROPERTIES = Object.keys(NO_FIT) as ReadonlyArray<keyof PanelFit>;

function isNoFit(fit: PanelFit): boolean {
	return FIT_PROPERTIES.every((property) => fit[property] === '');
}

function writeFit(panel: HTMLElement, fit: PanelFit): void {
	for (const property of FIT_PROPERTIES) panel.style[property] = fit[property];
}

function readGeometry(panel: HTMLElement, layer: HTMLElement): PanelGeometry {
	const { left, top, width, height } = panel.getBoundingClientRect();
	const anchor = panel.offsetParent ?? panel.parentElement;
	const visibleRange = readVisibleRange(layer);
	return {
		left,
		width,
		offsetLeft: panel.offsetLeft,
		viewportWidth: document.documentElement.clientWidth,
		top,
		height,
		anchorTop: anchor ? anchor.getBoundingClientRect().top : top,
		margin: Number.parseFloat(getComputedStyle(panel).marginTop) || 0,
		visibleTop: visibleRange.top,
		visibleBottom: visibleRange.bottom,
	};
}

function computeHorizontalFit(
	geometry: Readonly<PanelGeometry>
): Pick<PanelFit, 'left' | 'maxWidth' | 'minWidth'> {
	const availableWidth = geometry.viewportWidth - 2 * VIEWPORT_GUTTER;
	const isTooWide = geometry.width > availableWidth;
	const visibleWidth = Math.min(geometry.width, availableWidth);
	const overflow =
		geometry.left + visibleWidth - (geometry.viewportWidth - VIEWPORT_GUTTER);
	return {
		left: overflow > 0 ? `${geometry.offsetLeft - overflow}px` : '',
		maxWidth: isTooWide ? `${availableWidth}px` : '',
		minWidth: isTooWide ? `${availableWidth}px` : '',
	};
}

function computeVerticalFit(
	geometry: Readonly<PanelGeometry>
): Omit<PanelFit, 'left' | 'maxWidth' | 'minWidth'> {
	const spaceBelow = geometry.visibleBottom - VIEWPORT_GUTTER - geometry.top;
	const spaceAbove =
		geometry.anchorTop -
		geometry.margin -
		(geometry.visibleTop + VIEWPORT_GUTTER);
	const isOverflowing = geometry.height > spaceBelow;
	const isFlipped = isOverflowing && spaceAbove > spaceBelow;
	const available = isFlipped ? spaceAbove : spaceBelow;
	const isCapped = geometry.height > available;
	return {
		top: isFlipped ? 'auto' : '',
		bottom: isFlipped ? '100%' : '',
		marginTop: isFlipped ? '0px' : '',
		marginBottom: isFlipped ? `${geometry.margin}px` : '',
		maxHeight: isCapped
			? `${Math.max(Math.floor(available), MIN_PANEL_HEIGHT)}px`
			: '',
	};
}

function computeFit(geometry: Readonly<PanelGeometry>): PanelFit {
	return {
		...computeHorizontalFit(geometry),
		...computeVerticalFit(geometry),
	};
}

const LAYER_PROPERTIES = ['width', 'height', 'left', 'top'] as const;

type UseDropdownViewportFitReturn = {
	layerRef: RefObject<HTMLDivElement | null>;
	panelRef: RefObject<HTMLDivElement | null>;
};

function clearLayer(layer: HTMLElement): void {
	for (const property of LAYER_PROPERTIES) layer.style[property] = '';
}

function findListbox(panel: HTMLElement): HTMLElement | null {
	return panel.querySelector<HTMLElement>('[role="listbox"]');
}

function applyFit(
	panel: HTMLElement,
	layer: HTMLElement,
	appliedFit: PanelFit
): PanelFit {
	const listbox = findListbox(panel);
	const scrollTop = listbox?.scrollTop ?? 0;
	if (!isNoFit(appliedFit)) writeFit(panel, NO_FIT);
	const nextFit = computeFit(readGeometry(panel, layer));
	if (!isNoFit(appliedFit) || !isNoFit(nextFit)) writeFit(panel, nextFit);
	if (listbox && listbox.scrollTop !== scrollTop) listbox.scrollTop = scrollTop;
	return nextFit;
}

/**
 * Keeps an open dropdown panel inside the visible screen, drawn above any
 * scrolling container such as the body of a modal. The panel stays where it is
 * in the DOM, inside `layerRef`: a fixed layer that mirrors the field (its
 * parent element) with inline width, height, left and top, so the panel,
 * absolutely positioned in it, is not clipped by the overflow of the field's
 * ancestors. Horizontally, a panel wider than the field is moved left with an
 * inline `left` (never a transform, which would create a containing block) and
 * capped to the viewport width (`min-width` too, since a consumer `min-w-*`
 * would beat the cap), so its left edge never goes below the gutter.
 * Vertically, a panel that does not fit below its field opens above it when
 * there is more room there, and its height is capped to the room available on
 * the chosen side (the visual viewport is used, so an on-screen keyboard
 * counts, narrowed by the ancestors that still clip a fixed element, see
 * `readVisibleRange`); the panel is a flex column, so its listbox scrolls
 * inside, and a re-fit keeps the listbox scroll position. A panel that already
 * fits gets no inline style. `autoUpdate` fits again on ancestor scroll and
 * resize, visual viewport changes, size changes of the field or the panel, and
 * layout shifts that move the field. Only a previously applied fit is cleared
 * before measuring, and a pass that ends where it started leaves the sizes
 * unchanged, so the observers settle. Attach `layerRef` to the fixed layer and
 * `panelRef` to the panel inside it; the inline styles are cleared on close.
 */
export function useDropdownViewportFit(
	isOpen: boolean
): UseDropdownViewportFitReturn {
	const layerRef = useRef<HTMLDivElement | null>(null);
	const panelRef = useRef<HTMLDivElement | null>(null);

	useLayoutEffect(() => {
		const layer = layerRef.current;
		const panel = panelRef.current;
		const anchor = layer?.parentElement;
		if (!isOpen || !layer || !panel || !anchor) return;
		let appliedFit = NO_FIT;

		const update = () => {
			placeDropdownLayer(layer, anchor);
			appliedFit = applyFit(panel, layer, appliedFit);
		};

		const stopTracking = autoUpdate(anchor, panel, update);
		return () => {
			stopTracking();
			clearLayer(layer);
			writeFit(panel, NO_FIT);
		};
	}, [isOpen]);

	return { layerRef, panelRef };
}
