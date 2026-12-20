import { describe, expect, it } from 'vitest';

import { buildChannelUrl } from '#site/shell/build_channel_url.ts';

describe('buildChannelUrl', () => {
	it('should stay at the base for the current channel', () => {
		expect(buildChannelUrl('stable', 'stable', '/ui/')).toBe('/ui/');
	});

	it('should go under next/ from the stable site', () => {
		expect(buildChannelUrl('next', 'stable', '/ui/')).toBe('/ui/next/');
	});

	it('should go one level up from the next site', () => {
		expect(buildChannelUrl('stable', 'next', '/ui/next/')).toBe('/ui/next/../');
	});
});
