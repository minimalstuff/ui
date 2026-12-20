import { defineConfig } from 'unocss';

import consumerConfig from '../.storybook/consumer_uno.config.ts';

const SITE_FILE_GLOBS = [
	'site/**/*.tsx',
	'src/components/**/*.docs.tsx',
	'src/components/**/*.example.tsx',
];

/** The library's own sources: their `ms-` utilities belong to the library stylesheet, not to the consumer one. */
const LIBRARY_SOURCES =
	/\/src\/components\/(?!.*\.(?:docs|example)\.tsx).*\.tsx($|\?)/;

/** The utilities of the docs site and of the examples, generated the way an app would. */
export default defineConfig({
	...consumerConfig,
	content: {
		filesystem: SITE_FILE_GLOBS,
		pipeline: {
			include: [/\.tsx($|\?)/],
			exclude: [/\.stories\.tsx($|\?)/, LIBRARY_SOURCES],
		},
	},
});
