import { parseComputedColor } from '#storybook/derive/parse_computed_color.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';

/** The colour a token has on an element, as the browser computes it for a background. */
export function readTokenColor(scope: Element, tokenName: string): OklabColor {
	const probe = document.createElement('span');
	probe.style.backgroundColor = `var(${tokenName})`;
	scope.append(probe);
	const value = getComputedStyle(probe).backgroundColor;
	probe.remove();
	return parseComputedColor(value);
}
