import type { ThemeDeclarations } from '#storybook/theme_generator/theme_declarations.ts';
import {
	MINIMUM_RATIOS,
	measureThemeContrast,
	type ContrastPair,
} from '#storybook/themes/measure_theme_contrast.ts';
import { UnparsableColorError } from '#theme/derive/unparsable_color_error.ts';
import type { ColorMode } from '#theme/token_names.ts';

const COLOR_MODES: readonly ColorMode[] = ['light', 'dark'];

export type ContrastMeasure = ContrastPair & {
	readonly mode: ColorMode;
	readonly minimum: number;
	readonly isTooLow: boolean;
};

/** Every contrast pair of the theme in both modes, with its WCAG minimum. */
export function measureContrast(theme: ThemeDeclarations): ContrastMeasure[] {
	try {
		return COLOR_MODES.flatMap((mode) =>
			measureThemeContrast(theme, mode).map((pair) => {
				const minimum = MINIMUM_RATIOS[pair.type];
				return { ...pair, mode, minimum, isTooLow: pair.ratio < minimum };
			})
		);
	} catch (error) {
		if (error instanceof UnparsableColorError) return [];
		throw error;
	}
}
