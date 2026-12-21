import path from 'node:path';
import type { Plugin } from 'vite';

import {
	EXAMPLE_THEMES_DIRECTORY,
	listExampleThemeFiles,
	readThemeSheets,
} from '#node-scripts/read_theme_sheets.ts';
import { readTokenSlots } from '#node-scripts/read_token_slots.ts';
import { buildThemeReference } from '#theme/reference/build_theme_reference.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

const SHEETS_MODULE_ID = 'virtual:ms-theme-sheets';
const REFERENCE_MODULE_ID = 'virtual:ms-theme-reference';
const MANIFEST_MODULE_ID = 'virtual:ms-token-manifest';
const MANIFEST_SOURCE = '#theme/token_manifest.ts';
const RESOLVED_PREFIX = '\0';

function exportConstants(constants: Readonly<Record<string, unknown>>): string {
	return Object.entries(constants)
		.map(([name, value]) => `export const ${name} = ${JSON.stringify(value)};`)
		.join('\n');
}

/**
 * Serves the modules the theme tooling of the docs site and of the tests reads, built on demand from
 * the token manifest and the example theme files:
 *
 * - `virtual:ms-theme-sheets`: `deriveSheet`, `probeSheet`, `exampleThemes`.
 * - `virtual:ms-theme-reference`: `themeReference`, the contract the Theme
 *   page lists, with the slots read from the committed `token_slots.json`.
 *
 * Neither is part of the library's bundle. In the browser the manifest is
 * served as data too: `#theme/token_manifest.ts` builds the icon tokens
 * from Node-only file reads, which a page that measures contrast cannot run.
 */
export function themeSheetsPlugin(rootDirectory: string): Plugin {
	const themesDirectory = path.resolve(rootDirectory, EXAMPLE_THEMES_DIRECTORY);

	return {
		name: 'ms-theme-sheets',
		enforce: 'pre',
		resolveId(source) {
			if (source === MANIFEST_SOURCE) {
				return `${RESOLVED_PREFIX}${MANIFEST_MODULE_ID}`;
			}
			if (source !== SHEETS_MODULE_ID && source !== REFERENCE_MODULE_ID) {
				return undefined;
			}
			return `${RESOLVED_PREFIX}${source}`;
		},
		async load(moduleId) {
			if (moduleId === `${RESOLVED_PREFIX}${SHEETS_MODULE_ID}`) {
				listExampleThemeFiles(themesDirectory).forEach((file) =>
					this.addWatchFile(file)
				);
				return exportConstants({ ...readThemeSheets(themesDirectory) });
			}
			if (moduleId === `${RESOLVED_PREFIX}${REFERENCE_MODULE_ID}`) {
				const slots = await readTokenSlots(
					path.resolve(rootDirectory, 'theme/token_slots.json')
				);
				return exportConstants({
					themeReference: buildThemeReference(TOKEN_MANIFEST, slots),
				});
			}
			if (moduleId === `${RESOLVED_PREFIX}${MANIFEST_MODULE_ID}`) {
				return exportConstants({ TOKEN_MANIFEST });
			}
			return undefined;
		},
	};
}
