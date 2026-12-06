import { BLUE_LIGHT_TINT } from '#theme/derive/blue_light_tint.ts';
import {
	aliasRecipe,
	mixRecipe,
	relativeRecipe,
	type ModeRecipes,
} from '#theme/derive/derivation_recipes.ts';
import { INK_FADE_DEGREES } from '#theme/derive/ink_fade_degrees.ts';

export type SurfaceDerivedRole =
	| 'ink-muted'
	| 'ink-subtle'
	| 'border-strong'
	| 'border-overlay'
	| 'scrollbar'
	| 'scrollbar-hover'
	| 'focus-offset'
	| 'focus-invalid'
	| 'selected-ink'
	| 'selected-soft'
	| 'item-active'
	| 'on-neutral-active';

export type SurfaceRecipe = {
	readonly source: string;
	readonly recipes: ModeRecipes;
};

const BORDER = 'border';
const READABLE_DARK_LIGHTNESS = 0.21;
const READABLE_LIGHT_LIGHTNESS = 0.967;
const CONTRAST_SWITCH_STEEPNESS = 1000;
const CONTRAST_SWITCH_OFFSET = 583;

/**
 * The text colour that reads on the source fill, picked by its lightness:
 * `min(max(l * -1000 + 583, 0.21), 0.967)` is the dark text lightness above
 * 0.583 (where black and white text have the same contrast) and the light one
 * below, with a ramp of 0.001. The text keeps a tint of the fill's hue.
 */
const CONTRAST_PICK = relativeRecipe({
	lightness: {
		scale: -CONTRAST_SWITCH_STEEPNESS,
		offset: CONTRAST_SWITCH_OFFSET,
		minimum: READABLE_DARK_LIGHTNESS,
		maximum: READABLE_LIGHT_LIGHTNESS,
	},
	chroma: { scale: 1.5 },
});
const STRONG_LIGHT = relativeRecipe({
	lightness: { offset: -0.056 },
	chroma: { scale: 1.667, maximum: 0.01 },
});
const STRONG_DARK = relativeRecipe({
	lightness: { offset: 0.073 },
	chroma: { scale: 0.882 },
});

/**
 * How every derived colour that is not a tone role is computed, by role. The
 * source is a colour token role: ink shades read `ink`, border shades and
 * scrollbars read `border`, the selection shades read `selected`.
 */
export const SURFACE_RECIPES: Readonly<
	Record<SurfaceDerivedRole, SurfaceRecipe>
> = {
	'ink-muted': {
		source: 'ink',
		recipes: {
			light: mixRecipe(79.5, 'surface'),
			dark: mixRecipe(86, 'surface'),
		},
	},
	'ink-subtle': {
		source: 'ink',
		recipes: {
			light: mixRecipe(70, 'surface'),
			dark: mixRecipe(62, 'surface'),
		},
	},
	'border-strong': {
		source: BORDER,
		recipes: { light: STRONG_LIGHT, dark: STRONG_DARK },
	},
	'border-overlay': {
		source: BORDER,
		recipes: {
			light: mixRecipe(46, 'surface-overlay'),
			dark: mixRecipe(42, 'surface-overlay'),
		},
	},
	scrollbar: {
		source: BORDER,
		recipes: { light: STRONG_LIGHT, dark: STRONG_DARK },
	},
	'scrollbar-hover': {
		source: BORDER,
		recipes: {
			light: relativeRecipe({
				lightness: { offset: -0.221 },
				chroma: { scale: 3.667, maximum: 0.022 },
			}),
			dark: relativeRecipe({
				lightness: { offset: 0.178 },
				chroma: { scale: 0.794 },
			}),
		},
	},
	'focus-offset': {
		source: 'surface',
		recipes: {
			light: aliasRecipe(),
			dark: relativeRecipe({
				lightness: { offset: -0.068 },
				chroma: { scale: 1.03, maximum: 0.034 },
			}),
		},
	},
	'focus-invalid': {
		source: 'danger',
		recipes: {
			light: relativeRecipe({
				lightness: { offset: 0.06 },
				chroma: { scale: 0.967 },
			}),
			dark: relativeRecipe({
				lightness: { offset: 0.06 },
				chroma: { scale: 0.967 },
			}),
		},
	},
	'selected-ink': {
		source: 'selected',
		recipes: {
			light: relativeRecipe({
				lightness: {
					fadingMaximum: {
						high: 0.488,
						low: 0.478,
						center: 262.9,
						width: INK_FADE_DEGREES,
					},
				},
				chroma: { scale: 0.992, maximum: 0.243 },
			}),
			dark: relativeRecipe({
				lightness: { minimum: 0.809 },
				chroma: { scale: 0.491 },
				hueShift: { offset: -8, center: 259.8 },
			}),
		},
	},
	'selected-soft': {
		source: 'selected',
		recipes: {
			light: mixRecipe(7.5, 'surface', BLUE_LIGHT_TINT),
			dark: mixRecipe(20, 'transparent'),
		},
	},
	'item-active': {
		source: 'selected',
		recipes: {
			light: mixRecipe(7.5, 'surface', BLUE_LIGHT_TINT),
			dark: relativeRecipe({
				lightness: { offset: -0.167 },
				chroma: { scale: 0.682 },
				alpha: 0.4,
			}),
		},
	},
	'on-neutral-active': {
		source: 'neutral-active',
		recipes: {
			light: CONTRAST_PICK,
			dark: CONTRAST_PICK,
		},
	},
};
