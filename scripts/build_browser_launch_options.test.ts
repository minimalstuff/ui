import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { buildBrowserLaunchOptions } from '#node-scripts/build_browser_launch_options.ts';

const BASE_OPTIONS = { args: ['--no-sandbox'] };

describe('buildBrowserLaunchOptions', () => {
	it('should add no Chrome argument when there is no diagnostic directory', () => {
		expect(
			buildBrowserLaunchOptions(BASE_OPTIONS, undefined, 'storybook-light')
		).toEqual(BASE_OPTIONS);
	});

	it('should ask for a network log named after the browser when there is a diagnostic directory', () => {
		expect(
			buildBrowserLaunchOptions(BASE_OPTIONS, '/diag', 'storybook-light')
		).toEqual({
			args: [
				'--no-sandbox',
				`--log-net-log=${path.join('/diag', 'storybook-light.json')}`,
			],
		});
	});
});
