import { type RefObject, useLayoutEffect, useRef } from 'react';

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

function readVisibleRange(): { top: number; bottom: number } {
	const visualViewport = window.visualViewport;
	if (visualViewport) {
		return {
			top: visualViewport.offsetTop,
			bottom: visualViewport.offsetTop + visualViewport.height,
		};
	}
	return { top: 0, bottom: document.documentElement.clientHeight };
}

function readGeometry(panel: HTMLElement): PanelGeometry {
	const { left, top, width, height } = panel.getBoundingClientRect();
	const anchor = panel.offsetParent ?? panel.parentElement;
	const visibleRange = readVisibleRange();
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

/**
 * Keeps an open dropdown panel inside the visible viewport. Horizontally, a
 * panel wider than the field is moved left with an inline `left` (never a
 * transform, which would create a containing block) and capped to the
 * viewport width (`min-width` too, since a consumer `min-w-*` would beat the
 * cap), so its left edge never goes below the gutter. Vertically, a panel
 * that does not fit below its field opens above it when there is more room
 * there, and its height is capped to the room available on the chosen side
 * (the visual viewport is used, so an on-screen keyboard counts); the panel is
 * a flex column, so its listbox scrolls inside. A panel that already fits gets
 * no inline style. It fits again on window and visual viewport resize, on
 * scroll of the page or of any container, and when the panel or its container
 * changes size. Only a previously applied fit is cleared before measuring, and
 * a pass that ends where it started leaves the size unchanged, so the
 * observers settle. Attach the returned ref to the panel.
 */
export function useDropdownViewportFit(
	isOpen: boolean
): RefObject<HTMLDivElement | null> {
	const panelRef = useRef<HTMLDivElement | null>(null);

	useLayoutEffect(() => {
		const panel = panelRef.current;
		if (!isOpen || !panel) return;
		let appliedFit = NO_FIT;

		const fitPanel = () => {
			if (!isNoFit(appliedFit)) writeFit(panel, NO_FIT);
			const nextFit = computeFit(readGeometry(panel));
			if (!isNoFit(appliedFit) || !isNoFit(nextFit)) writeFit(panel, nextFit);
			appliedFit = nextFit;
		};

		fitPanel();
		const visualViewport = window.visualViewport;
		window.addEventListener('resize', fitPanel);
		window.addEventListener('scroll', fitPanel, true);
		visualViewport?.addEventListener('resize', fitPanel);
		visualViewport?.addEventListener('scroll', fitPanel);
		const observer =
			typeof ResizeObserver === 'undefined'
				? null
				: new ResizeObserver(fitPanel);
		observer?.observe(panel);
		if (panel.parentElement) observer?.observe(panel.parentElement);
		return () => {
			window.removeEventListener('resize', fitPanel);
			window.removeEventListener('scroll', fitPanel, true);
			visualViewport?.removeEventListener('resize', fitPanel);
			visualViewport?.removeEventListener('scroll', fitPanel);
			observer?.disconnect();
			writeFit(panel, NO_FIT);
		};
	}, [isOpen]);

	return panelRef;
}
