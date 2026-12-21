import presetIcons from '@unocss/preset-icons';
import { defineConfig, presetWind4 } from 'unocss';

import { CONSUMER_UNO_MODULE_PREFIX } from '#node-scripts/consumer_stylesheet_plugin.ts';

const CONSUMER_FILE_GLOBS = [
	'src/**/*.stories.tsx',
	'src/**/*.example.tsx',
	'src/**/*.browser.test.tsx',
	'testing/**/*.browser.test.tsx',
	'src/**/*.mdx',
	'site/overview/**/*.{ts,tsx}',
	'.storybook/**/*.{ts,tsx,mdx}',
];
const CONSUMER_PIPELINE_INCLUDE = [
	/\.stories\.tsx($|\?)/,
	/\.example\.tsx($|\?)/,
	/\.browser\.test\.tsx($|\?)/,
	/\.mdx($|\?)/,
	'site/overview/**/*.{ts,tsx}',
	'.storybook/**/*.{ts,tsx}',
];
const CONSUMER_PIPELINE_EXCLUDE = [
	/\.(css|postcss|sass|scss|less|stylus|styl)($|\?)/,
];

/**
 * UnoCSS configuration of a typical app, for everything Storybook renders
 * around the components: story layouts, decorators and docs pages. The
 * library's own utilities (prefixed `ms-`) come from `uno.config.ts`, which
 * never scans these files, so the two stylesheets only meet in the browser,
 * the way a library and an app do.
 */
export default defineConfig({
	virtualModulePrefix: CONSUMER_UNO_MODULE_PREFIX,
	shortcuts: { 'overview-card-wide': 'sm:col-span-2' },
	presets: [presetWind4(), presetIcons({ cdn: 'https://esm.sh/' })],
	content: {
		filesystem: CONSUMER_FILE_GLOBS,
		pipeline: {
			include: CONSUMER_PIPELINE_INCLUDE,
			exclude: CONSUMER_PIPELINE_EXCLUDE,
		},
	},
});
