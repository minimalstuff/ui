import type { Rule } from 'unocss';

/**
 * `ms-icon-size-<steps>` sizes an element that takes the app's own icon class,
 * on the spacing scale. Icon generators size such a class in `em` (UnoCSS
 * `preset-icons`: `width: 1em`), with the same specificity as a utility and a
 * stylesheet loaded after the library's, so a width alone loses. The font size
 * makes that `1em` the same length, whatever the order, and a size utility of
 * the app still wins.
 */
export const ICON_SIZE_RULES: readonly Rule[] = [
	[
		/^ms-icon-size-(\d+(?:\.5)?)$/,
		([, steps]) => {
			const size = `calc(var(--ms-spacing) * ${steps})`;
			return { width: size, height: size, 'font-size': size };
		},
	],
];
