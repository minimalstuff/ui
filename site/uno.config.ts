import { defineConfig } from 'unocss';

import consumerConfig from '../.storybook/consumer_uno.config.ts';

const SITE_FILE_GLOBS = [
	'site/**/*.tsx',
	'src/components/**/*.docs.tsx',
	'src/components/**/*.example.tsx',
];

/** The utilities of the docs site and of the examples, generated the way an app would. */
export default defineConfig({
	...consumerConfig,
	content: {
		filesystem: SITE_FILE_GLOBS,
		pipeline: { include: [/\.tsx($|\?)/], exclude: [/\.stories\.tsx($|\?)/] },
	},
});
