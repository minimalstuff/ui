import { buildIconImage } from '#theme/build_icon_image.ts';

const SVG_ROOT = /<svg\b([^>]*)>([\s\S]*)<\/svg>/i;
const VIEW_BOX =
	/viewBox\s*=\s*["']\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*["']/i;
const FORBIDDEN_CONTENT = /<script\b|\son\w+\s*=/i;

export class InvalidIconSvgError extends Error {
	readonly code = 'E_INVALID_ICON_SVG';
}

/**
 * The `url("data:image/svg+xml...")` of an icon pasted as SVG markup: its
 * `viewBox` is kept and its body is drawn with the colour the library gives
 * it, so write `currentColor` for fills and strokes.
 */
export function buildIconFromSvg(markup: string): string {
	if (FORBIDDEN_CONTENT.test(markup)) {
		throw new InvalidIconSvgError(
			'The SVG holds a script or an event handler.'
		);
	}
	const root = SVG_ROOT.exec(markup.trim());
	if (!root) throw new InvalidIconSvgError('No <svg> element found.');
	const viewBox = VIEW_BOX.exec(root[1]);
	if (!viewBox) throw new InvalidIconSvgError('The <svg> needs a viewBox.');
	return buildIconImage(Number(viewBox[1]), Number(viewBox[2]), root[2].trim());
}
