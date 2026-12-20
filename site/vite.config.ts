import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import UnoCSS from 'unocss/vite';
import { defineConfig } from 'vite';

import { consumerStylesheetPlugin } from '#node-scripts/consumer_stylesheet_plugin.ts';
import { libraryStylesheetPlugin } from '#node-scripts/library_stylesheet_plugin.ts';
import { themeSheetsPlugin } from '#node-scripts/theme_sheets_plugin.ts';
import { docsDataPlugin } from '#site/plugins/docs_data_plugin.ts';
import { staticSitePlugin } from '#site/plugins/static_site_plugin.ts';
import { THEME_INIT_SCRIPT } from '../src/stores/theme_store/theme_init_script.ts';

const DEFAULT_PORT = 6007;

const rootDirectory = path.resolve(import.meta.dirname, '..');
const { version } = JSON.parse(
	readFileSync(path.join(rootDirectory, 'package.json'), 'utf-8')
) as { version: string };

export default defineConfig(({ command }) => ({
	root: import.meta.dirname,
	base: process.env.SITE_BASE ?? '/',
	publicDir: path.join(rootDirectory, 'public'),
	define: {
		'import.meta.env.SITE_VERSION': JSON.stringify(version),
		'import.meta.env.SITE_CHANNEL': JSON.stringify(
			process.env.SITE_CHANNEL ?? (command === 'serve' ? 'next' : 'stable')
		),
	},
	plugins: [
		libraryStylesheetPlugin(rootDirectory),
		UnoCSS({
			configFile: path.join(rootDirectory, 'uno.config.ts'),
			inspector: false,
		}),
		themeSheetsPlugin(rootDirectory),
		consumerStylesheetPlugin(),
		UnoCSS({
			configFile: path.join(rootDirectory, 'site/uno.config.ts'),
			inspector: false,
		}),
		docsDataPlugin(rootDirectory),
		staticSitePlugin(THEME_INIT_SCRIPT),
		react(),
	],
	server: {
		host: '0.0.0.0',
		port: Number(process.env.DOCS_PORT ?? DEFAULT_PORT),
	},
	preview: {
		host: '0.0.0.0',
		port: Number(process.env.DOCS_PORT ?? DEFAULT_PORT),
	},
	build: {
		outDir: path.join(rootDirectory, 'site-dist'),
		emptyOutDir: true,
	},
}));
