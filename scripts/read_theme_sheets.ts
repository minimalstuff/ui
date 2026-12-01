import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

import { buildProbeTheme } from '#theme/build_probe_theme.ts';
import { buildDeriveStylesheet } from '#theme/derive/build_derive_stylesheet.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

export const EXAMPLE_THEMES_DIRECTORY = '.storybook/themes';

const STYLESHEET_EXTENSION = '.css';

export type ThemeSheets = {
	/** `derive.css`, generated from the manifest like `dist/derive.css`. */
	readonly deriveSheet: string;
	/** The probe theme (spec 9.3). */
	readonly probeSheet: string;
	/** The hand-written example themes, by file name without the extension. */
	readonly exampleThemes: Readonly<Record<string, string>>;
};

export function listExampleThemeFiles(directory: string): string[] {
	return readdirSync(directory)
		.filter((name) => name.endsWith(STYLESHEET_EXTENSION))
		.sort()
		.map((name) => path.join(directory, name));
}

/**
 * Every stylesheet Storybook can put on the docs besides the library's own:
 * generated from the manifest or read from the example theme files, so that
 * nothing of it is in the published bundle and no build of `dist/` is needed.
 */
export function readThemeSheets(
	directory: string = EXAMPLE_THEMES_DIRECTORY
): ThemeSheets {
	const exampleThemes = Object.fromEntries(
		listExampleThemeFiles(directory).map((file) => [
			path.basename(file, STYLESHEET_EXTENSION),
			readFileSync(file, 'utf8'),
		])
	);
	return {
		deriveSheet: buildDeriveStylesheet(TOKEN_MANIFEST),
		probeSheet: buildProbeTheme(TOKEN_MANIFEST).css,
		exampleThemes,
	};
}
