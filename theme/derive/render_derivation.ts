import type {
	AdjustedColor,
	Derivation,
	HueShift,
} from '#theme/derive/derivation_types.ts';
import { formatNumber } from '#theme/derive/format_number.ts';
import { renderChannel } from '#theme/derive/render_channel.ts';
import { HUE_FADE_DEGREES } from '#theme/derive/shift_hue.ts';

function renderHue(shift: Readonly<HueShift> | undefined): string {
	if (shift === undefined) return 'h';
	const sign = shift.offset < 0 ? '-' : '+';
	const offset = formatNumber(Math.abs(shift.offset));
	const center = formatNumber(shift.center);
	return `calc(h ${sign} ${offset} * max(0, 1 - max(h - ${center}, ${center} - h) / ${HUE_FADE_DEGREES}))`;
}

function renderAdjusted(
	source: string,
	adjusted: Readonly<AdjustedColor>,
	alpha: number | undefined
): string {
	const lightness = renderChannel('l', adjusted.lightness);
	const chroma = renderChannel('c', adjusted.chroma);
	const alphaPart = alpha === undefined ? '' : ` / ${formatNumber(alpha)}`;
	return `oklch(from ${source} ${lightness} ${chroma} ${renderHue(adjusted.hueShift)}${alphaPart})`;
}

/**
 * The CSS value of a derivation. `readToken` writes how a token is read:
 * `var(--ms-light-color-primary)` for a source of the root rules,
 * `var(--ms-color-primary)` for the resolved token of a local scope.
 */
export function renderDerivation(
	derivation: Readonly<Derivation>,
	readToken: (tokenName: string) => string
): string {
	const source = readToken(derivation.source);
	switch (derivation.kind) {
		case 'alias':
			return source;
		case 'relative':
			return renderAdjusted(source, derivation, derivation.alpha);
		case 'mix': {
			const into =
				derivation.into === 'transparent'
					? 'transparent'
					: readToken(derivation.into);
			const mixed =
				derivation.adjust === undefined
					? source
					: renderAdjusted(source, derivation.adjust, undefined);
			return `color-mix(in oklab, ${mixed} ${formatNumber(derivation.amount)}%, ${into})`;
		}
	}
}
