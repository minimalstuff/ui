import { symbols, type Rule } from 'unocss';

import { ICON_DEFINITIONS } from '#theme/icon_definitions.ts';

export const ICON_LAYER = 'icons';

const ICON_KEYS: ReadonlySet<string> = new Set(
	ICON_DEFINITIONS.map(({ key }) => key)
);

/**
 * `ms-icon-<key>` draws the icon of `--ms-icon-<key>` as a mask over the
 * text colour, one `1em` square: the box and the mask of the former
 * `ms-i-*` utilities. It sits in the `icons` layer, before the utilities, so
 * a size class on the same element still wins. Forced colors replaces a
 * background with the page one, which would erase the icon: there it is
 * painted with the system text colour.
 */
export const ICON_RULES: readonly Rule[] = [
	[
		/^ms-icon-([a-z-]+)$/,
		([, key]) => {
			if (!ICON_KEYS.has(key)) return undefined;
			return [
				{
					'-webkit-mask-image': `var(--ms-icon-${key})`,
					'mask-image': `var(--ms-icon-${key})`,
					'-webkit-mask-repeat': 'no-repeat',
					'mask-repeat': 'no-repeat',
					'-webkit-mask-size': '100% 100%',
					'mask-size': '100% 100%',
					'background-color': 'currentColor',
					color: 'inherit',
					width: '1em',
					height: '1em',
				},
				{
					[symbols.parent]: '@media (forced-colors: active)',
					'forced-color-adjust': 'none',
					'background-color': 'CanvasText',
				},
			];
		},
		{ layer: ICON_LAYER },
	],
];
