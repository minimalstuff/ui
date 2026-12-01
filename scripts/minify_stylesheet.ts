import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { build } from 'vite';

const ENTRY_FILE_NAME = 'entry.js';

/**
 * Bundles a stylesheet the way a Vite build does, with its default minifier
 * and, when given, the browser targets of a consumer.
 */
export async function minifyStylesheet(
	stylesheetPath: string,
	cssTarget?: readonly string[]
): Promise<string> {
	const workingDirectory = await mkdtemp(path.join(tmpdir(), 'ms-ui-css-'));
	try {
		const entryPath = path.join(workingDirectory, ENTRY_FILE_NAME);
		await writeFile(
			entryPath,
			`import ${JSON.stringify(path.resolve(stylesheetPath))};\n`
		);
		const output = await build({
			configFile: false,
			logLevel: 'silent',
			build: {
				write: false,
				...(cssTarget && { cssTarget: [...cssTarget] }),
				lib: { entry: entryPath, formats: ['es'] },
			},
		});
		const bundles = Array.isArray(output) ? output : [output];
		const stylesheet = bundles
			.flatMap((bundle) => ('output' in bundle ? bundle.output : []))
			.find((file) => file.type === 'asset' && file.fileName.endsWith('.css'));
		if (stylesheet?.type !== 'asset') {
			throw new Error('The minification produced no stylesheet.');
		}
		return String(stylesheet.source);
	} finally {
		await rm(workingDirectory, { recursive: true, force: true });
	}
}
