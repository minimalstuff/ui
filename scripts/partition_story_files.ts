const STATE_STORY_WEIGHT = 12;
const STORY_WEIGHT = 1;
const STATE_STORY_SUFFIXES = [
	'.states.stories.tsx',
	'/states.browser.test.tsx',
	'.states.browser.test.tsx',
];

class ShardSpecificationError extends Error {
	readonly code = 'E_SHARD_SPECIFICATION';
}

function parseShard(shard: string): { index: number; count: number } {
	const match = /^(\d+)\/(\d+)$/.exec(shard);
	const index = Number(match?.[1]);
	const count = Number(match?.[2]);
	if (!match || index < 1 || index > count) {
		throw new ShardSpecificationError(
			`The shard "${shard}" must look like 2/6, from 1 to the count`
		);
	}
	return { index, count };
}

/**
 * The story files of one shard. Vitest's own `--shard` splits the two browser
 * instances of a file apart and can run one of them twice and the other never,
 * so the files are split here and each shard runs both instances of its files.
 * A state story weighs more than another: files go, heaviest first, to the
 * shard with the least weight so far, in a fixed order.
 */
export function partitionStoryFiles(
	files: readonly string[],
	shard: string
): string[] {
	const { index, count } = parseShard(shard);
	const weightOf = (file: string): number =>
		STATE_STORY_SUFFIXES.some((suffix) => file.endsWith(suffix))
			? STATE_STORY_WEIGHT
			: STORY_WEIGHT;
	const ordered = files.toSorted(
		(first, second) =>
			weightOf(second) - weightOf(first) || first.localeCompare(second)
	);
	const loads = Array.from({ length: count }, () => 0);
	const assigned: string[][] = Array.from({ length: count }, () => []);
	for (const file of ordered) {
		const lightest = loads.indexOf(Math.min(...loads));
		loads[lightest] += weightOf(file);
		assigned[lightest].push(file);
	}
	return assigned[index - 1].toSorted();
}
