import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { minifyStylesheet } from '#node-scripts/minify_stylesheet.ts';
import { buildDeriveStylesheet } from '#theme/derive/build_derive_stylesheet.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

const DERIVE_STYLESHEET_PATH = 'dist/derive.css';
const RAW_STYLESHEET_NAME = 'derive.css';

/** Writes `dist/derive.css`: the stylesheet the manifest generates, minified like `dist/minimalstuff-ui.css`. */
async function main(): Promise<void> {
	const workingDirectory = await mkdtemp(path.join(tmpdir(), 'ms-ui-derive-'));
	try {
		const rawPath = path.join(workingDirectory, RAW_STYLESHEET_NAME);
		await writeFile(rawPath, buildDeriveStylesheet(TOKEN_MANIFEST));
		await writeFile(DERIVE_STYLESHEET_PATH, await minifyStylesheet(rawPath));
	} finally {
		await rm(workingDirectory, { recursive: true, force: true });
	}
}

if (import.meta.main) {
	await main();
}
