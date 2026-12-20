import { minimalstuffPreset } from '@minimalstuff/tooling/knip';

/** Helpers ported ahead of the tests that use them, as the stories move to the docs site one batch at a time. */
const PORTED_HELPERS_WITHOUT_TESTS_YET = 'testing/play_helpers.ts';

export default minimalstuffPreset({
	entry: [
		'.storybook/channel_links/*.mdx',
		'.storybook/consumer_uno.config.ts',
		'scripts/read_net_log_errors.ts',
		'.storybook/style_snapshot/style_snapshot_setup.ts',
		'.storybook/style_check/style_check_setup.ts',
		'.storybook/derive/*.check.{ts,tsx}',
		'site/main.tsx',
		'site/vite.config.ts',
		'site/uno.config.ts',
		'testing/**/*.browser.test.tsx',
		'src/**/*.browser.test.tsx',
		'src/components/**/*.docs.tsx',
		'src/components/**/*.example.tsx',
	],
	project: [
		'src/**/*.{ts,tsx}',
		'.storybook/**/*.{ts,tsx,mdx}',
		'scripts/**/*.ts',
		'site/**/*.{ts,tsx}',
		'testing/**/*.{ts,tsx}',
	],
	ignoreIssues: { [PORTED_HELPERS_WITHOUT_TESTS_YET]: ['exports'] },
	ignoreDependencies: [
		'@iconify-json/mdi',
		'@iconify-json/svg-spinners',
		'@iconify-json/tabler',
	],
});
