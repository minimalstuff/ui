import { copyFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

/**
 * Applies the stored colour mode before the first paint, and writes `404.html`
 * so that a static host serves the app on any path route.
 */
export function staticSitePlugin(themeInitScript: string): Plugin {
	let outputDirectory = '';
	return {
		name: 'ms-static-site',
		configResolved(config) {
			outputDirectory = path.resolve(config.root, config.build.outDir);
		},
		transformIndexHtml() {
			return [
				{
					tag: 'script',
					children: themeInitScript,
					injectTo: 'head-prepend',
				},
			];
		},
		writeBundle() {
			copyFileSync(
				path.join(outputDirectory, 'index.html'),
				path.join(outputDirectory, '404.html')
			);
		},
	};
}
