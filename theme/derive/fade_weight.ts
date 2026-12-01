/** `max(0, 1 - max(h - center, center - h) / width)`: 1 at the center, 0 at `width` degrees or more from it. */
export function fadeWeight(hue: number, center: number, width: number): number {
	const distance = Math.max(hue - center, center - hue);
	return Math.max(0, 1 - distance / width);
}
