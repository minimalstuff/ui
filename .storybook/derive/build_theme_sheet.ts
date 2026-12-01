import { getModeSourceName } from '#theme/token_names.ts';

/** A theme on `:root` that sets the same base colours (resolved token name to CSS colour) as the sources of both modes. */
export function buildThemeSheet(
	bases: Readonly<Record<string, string>>
): string {
	const declarations = Object.entries(bases).flatMap(([name, value]) => [
		`${getModeSourceName(name, 'light')}:${value};`,
		`${getModeSourceName(name, 'dark')}:${value};`,
	]);
	return `:root{${declarations.join('')}}`;
}
