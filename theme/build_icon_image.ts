const ICON_SIZE = '1em';
const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

/**
 * Encodes an SVG for a `url("data:...")` the way Iconify does: quotes become
 * single quotes and the characters that end a CSS or URL token are escaped.
 */
function encodeSvg(svg: string): string {
	return svg
		.replaceAll('"', "'")
		.replaceAll('%', '%25')
		.replaceAll('#', '%23')
		.replaceAll('<', '%3C')
		.replaceAll('>', '%3E')
		.replace(/\s+/g, ' ');
}

/**
 * The whole CSS image of an icon: a `url("data:image/svg+xml...")` of a
 * square or rectangular viewBox holding `body`, sized `1em`, drawn with
 * `currentColor` so a mask on it takes the text colour.
 */
export function buildIconImage(
	viewBoxWidth: number,
	viewBoxHeight: number,
	body: string
): string {
	const svg = `<svg viewBox="0 0 ${viewBoxWidth} ${viewBoxHeight}" width="${ICON_SIZE}" height="${ICON_SIZE}" xmlns="${SVG_NAMESPACE}" >${body}</svg>`;
	return `url("data:image/svg+xml;utf8,${encodeSvg(svg)}")`;
}
