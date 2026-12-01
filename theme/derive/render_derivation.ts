import type { Derivation } from '#theme/derive/derivation_types.ts';
import { formatNumber } from '#theme/derive/format_number.ts';
import { renderChannel } from '#theme/derive/render_channel.ts';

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
		case 'mix': {
			const into =
				derivation.into === 'transparent'
					? 'transparent'
					: readToken(derivation.into);
			return `color-mix(in oklab, ${source} ${formatNumber(derivation.amount)}%, ${into})`;
		}
		case 'relative': {
			const lightness = renderChannel('l', derivation.lightness);
			const chroma = renderChannel('c', derivation.chroma);
			const hue =
				derivation.hueOffset === undefined
					? 'h'
					: renderChannel('h', { offset: derivation.hueOffset });
			const alpha =
				derivation.alpha === undefined
					? ''
					: ` / ${formatNumber(derivation.alpha)}`;
			return `oklch(from ${source} ${lightness} ${chroma} ${hue}${alpha})`;
		}
	}
}
