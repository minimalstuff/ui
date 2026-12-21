import type { ThemeReference } from '#theme/reference/theme_reference_types.ts';
import { getModeSourceName } from '#theme/token_names.ts';

/** The value each token a theme can set has without a theme, by the name a stylesheet writes it under. */
export type StockValues = ReadonlyMap<string, string>;

/**
 * Derived colours are left out (`derive.css` computes them). A token with a
 * default per mode is written under its two sources, any other under its own
 * name.
 */
export function buildStockValues(
	reference: Readonly<ThemeReference>
): StockValues {
	const entries = reference.sections
		.flatMap(({ tokens }) => tokens)
		.filter(({ nature }) => nature !== 'derived')
		.flatMap((token): [string, string][] =>
			token.dark === undefined
				? [[token.name, token.light]]
				: [
						[getModeSourceName(token.name, 'light'), token.light],
						[getModeSourceName(token.name, 'dark'), token.dark],
					]
		);
	return new Map(entries);
}
