import { describe, expect, it } from 'vitest';

import { readTestTitles } from '#site/plugins/read_test_titles.ts';

describe('readTestTitles', () => {
	it('should group titles by their nearest describe, table tests and skips included', () => {
		const source = `
			describe('Chip', () => {
				it('should render', () => {});
				describe('when loading', () => {
					test.each([1])('should wait', () => {});
					it.skip('should spin', () => {});
				});
			});
		`;

		expect(readTestTitles(source)).toEqual([
			{ title: 'Chip', tests: ['should render'] },
			{ title: 'when loading', tests: ['should wait', 'should spin'] },
		]);
	});
});
