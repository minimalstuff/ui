function readOffset(layer: HTMLElement, property: 'left' | 'top'): number {
	const offset = Number.parseFloat(layer.style[property]);
	return Number.isNaN(offset) ? 0 : offset;
}

/**
 * Puts the fixed `layer` exactly over `anchor` with inline width, height, left
 * and top. Each offset is its current value plus the gap still measured
 * between the two rects, so it stays right whatever ancestor is the containing
 * block of the fixed layer.
 */
export function placeDropdownLayer(
	layer: HTMLElement,
	anchor: HTMLElement
): void {
	if (layer.style.left === '') layer.style.left = '0px';
	if (layer.style.top === '') layer.style.top = '0px';
	const layerRect = layer.getBoundingClientRect();
	const anchorRect = anchor.getBoundingClientRect();
	const left = readOffset(layer, 'left') + anchorRect.left - layerRect.left;
	const top = readOffset(layer, 'top') + anchorRect.top - layerRect.top;
	layer.style.width = `${anchorRect.width}px`;
	layer.style.height = `${anchorRect.height}px`;
	layer.style.left = `${left}px`;
	layer.style.top = `${top}px`;
}
