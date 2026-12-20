import {
	type ContrastMeasure,
	measureContrast,
} from '#storybook/theme_generator/measure_contrast.ts';
import { parseThemeDeclarations } from '#storybook/theme_generator/theme_declarations.ts';
import type { ContrastPairType } from '#storybook/themes/measure_theme_contrast.ts';
import type { ColorMode } from '#theme/token_names.ts';

/** The contrasts of the pairs a component draws with, for a theme sheet in one mode. */
export function selectContrastMeasures(
	themeSheet: string,
	mode: ColorMode,
	pairTypes: readonly ContrastPairType[]
): ContrastMeasure[] {
	return measureContrast(parseThemeDeclarations(themeSheet)).filter(
		(measure) => measure.mode === mode && pairTypes.includes(measure.type)
	);
}
