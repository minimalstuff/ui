import type { TokenSlots } from '#node-scripts/build_token_slots.ts';

/**
 * What differs between the committed token slots and the ones a complete
 * style check measured: a token that gained, lost or changed its slots, a
 * token the file lacks, a token the file still has.
 */
export function findStaleTokenSlots(
	committed: TokenSlots,
	measured: TokenSlots
): string[] {
	const names = Array.from(
		new Set([...Object.keys(committed), ...Object.keys(measured)])
	).sort();
	return names.flatMap((name) => {
		if (committed[name] === measured[name]) return [];
		if (committed[name] === undefined) return [`${name} is missing`];
		if (measured[name] === undefined) return [`${name} is no longer read`];
		return [`${name} is read by other slots`];
	});
}
