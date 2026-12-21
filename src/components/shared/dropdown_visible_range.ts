export type VisibleRange = {
	top: number;
	bottom: number;
};

const FIXED_CONTAINING_BLOCK_PROPERTIES = [
	'transform',
	'translate',
	'scale',
	'rotate',
	'perspective',
	'filter',
	'backdrop-filter',
] as const;

const CONTAINING_BLOCK_WILL_CHANGE =
	/\b(transform|translate|scale|rotate|perspective|filter|backdrop-filter)\b/;
const CONTAINING_BLOCK_CONTAIN = /\b(paint|layout|strict|content)\b/;
const PAINT_CONTAIN = /\b(paint|strict|content)\b/;

function hasValue(style: CSSStyleDeclaration, property: string): boolean {
	const value = style.getPropertyValue(property).trim();
	return value !== '' && value !== 'none';
}

function isFixedContainingBlock(style: CSSStyleDeclaration): boolean {
	const isSetByProperty = FIXED_CONTAINING_BLOCK_PROPERTIES.some((property) =>
		hasValue(style, property)
	);
	if (isSetByProperty) return true;
	const containerType = style.getPropertyValue('container-type').trim();
	if (containerType !== '' && containerType !== 'normal') return true;
	return (
		CONTAINING_BLOCK_CONTAIN.test(style.getPropertyValue('contain')) ||
		CONTAINING_BLOCK_WILL_CHANGE.test(style.getPropertyValue('will-change'))
	);
}

function clipsVertically(style: CSSStyleDeclaration): boolean {
	const overflowY = style.getPropertyValue('overflow-y').trim();
	if (overflowY !== '' && overflowY !== 'visible') return true;
	return PAINT_CONTAIN.test(style.getPropertyValue('contain'));
}

function readViewportRange(): VisibleRange {
	const visualViewport = window.visualViewport;
	if (visualViewport) {
		return {
			top: visualViewport.offsetTop,
			bottom: visualViewport.offsetTop + visualViewport.height,
		};
	}
	return { top: 0, bottom: document.documentElement.clientHeight };
}

function isDocumentRoot(element: Element): boolean {
	return element === document.body || element === document.documentElement;
}

/**
 * The vertical range of the screen in which a fixed element placed inside
 * `layer` stays visible: the visual viewport, narrowed by the ancestors that
 * still clip a fixed descendant. A fixed element escapes the overflow of the
 * ancestors between it and its containing block, so walking up from `layer`,
 * nothing clips until an ancestor that is a containing block for fixed
 * descendants (transform, filter, `contain`, ...) is met; that ancestor and the
 * ones above it clip when their overflow is not visible. Without such an
 * ancestor, only the viewport counts.
 */
export function readVisibleRange(layer: HTMLElement): VisibleRange {
	let range = readViewportRange();
	let hasContainingBlock = false;
	for (
		let node = layer.parentElement;
		node && !isDocumentRoot(node);
		node = node.parentElement
	) {
		const style = getComputedStyle(node);
		hasContainingBlock = hasContainingBlock || isFixedContainingBlock(style);
		if (!hasContainingBlock || !clipsVertically(style)) continue;
		const { top, bottom } = node.getBoundingClientRect();
		range = {
			top: Math.max(range.top, top),
			bottom: Math.min(range.bottom, bottom),
		};
	}
	return range;
}
