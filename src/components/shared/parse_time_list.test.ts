import { describe, expect, test } from 'vitest';

import { parseTimeList, parseTimeMs } from '#components/shared/parse_time_list';

describe('parseTimeMs', () => {
	test.each([
		['150ms', 150],
		['.2s', 200],
		['0.25s', 250],
		['0s', 0],
		[' 1s ', 1000],
	])('should read %s as %d milliseconds', (time, milliseconds) => {
		expect(parseTimeMs(time)).toBe(milliseconds);
	});

	test.each(['', 'auto', 'calc(1s)', '200'])(
		'should read the non-time %j as 0',
		(text) => {
			expect(parseTimeMs(text)).toBe(0);
		}
	);
});

describe('parseTimeList', () => {
	test('should read every entry of a comma-separated list', () => {
		expect(parseTimeList('150ms, .3s')).toEqual([150, 300]);
	});

	test('should give an empty list for an empty text', () => {
		expect(parseTimeList('')).toEqual([]);
	});
});
