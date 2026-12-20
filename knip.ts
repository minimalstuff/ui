import { minimalstuffPreset } from '@minimalstuff/tooling/knip';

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
		'src/components/**/*.docs.tsx',
		'src/components/**/*.example.tsx',
	],
	project: [
		'src/**/*.{ts,tsx}',
		'.storybook/**/*.{ts,tsx,mdx}',
		'scripts/**/*.ts',
		'site/**/*.{ts,tsx}',
	],
	ignoreDependencies: [
		'@iconify-json/mdi',
		'@iconify-json/svg-spinners',
		'@iconify-json/tabler',
	],
});
