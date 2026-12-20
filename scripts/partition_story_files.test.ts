import { describe, expect, test } from 'vitest';

import { partitionStoryFiles } from '#node-scripts/partition_story_files.ts';

const FILES = [
	'src/a/a.stories.tsx',
	'src/b/b.stories.tsx',
	'src/c/c.stories.tsx',
	'src/a/a.states.stories.tsx',
	'src/b/b.states.stories.tsx',
	'src/a/a.browser.test.tsx',
	'testing/states.browser.test.tsx',
];

describe('partitionStoryFiles', () => {
	test('should give every file to exactly one shard', () => {
		const shards = [1, 2, 3].map((index) =>
			partitionStoryFiles(FILES, `${index}/3`)
		);

		expect(shards.flat().toSorted()).toEqual(FILES.toSorted());
	});

	test('should not depend on the order the files are listed in', () => {
		expect(partitionStoryFiles(FILES.toReversed(), '2/3')).toEqual(
			partitionStoryFiles(FILES, '2/3')
		);
	});

	test('should spread the state stories over the shards', () => {
		const counts = [1, 2].map(
			(index) =>
				partitionStoryFiles(FILES, `${index}/2`).filter((file) =>
					file.endsWith('.states.stories.tsx')
				).length
		);

		expect(counts).toEqual([1, 1]);
	});

	test('should spread the state test of the browser tests like a state story', () => {
		const counts = [1, 2, 3].map(
			(index) =>
				partitionStoryFiles(FILES, `${index}/3`).filter(
					(file) =>
						file.endsWith('.states.stories.tsx') ||
						file.endsWith('/states.browser.test.tsx')
				).length
		);

		expect(counts).toEqual([1, 1, 1]);
	});

	test('should refuse a shard outside the count', () => {
		expect(() => partitionStoryFiles(FILES, '4/3')).toThrow('must look like');
	});
});
