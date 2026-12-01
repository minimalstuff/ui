import type { TokenMap } from '#node-scripts/build_token_map.ts';

/** Token, then the slots that read it, space separated and sorted: one short line per token in the committed file. */
export type TokenSlots = Readonly<Record<string, string>>;

const UNSLOTTED_LABEL = '(no slot)';
export const SLOT_SEPARATOR = ' ';

/**
 * The compact form of the token map that is committed (`theme/token_slots.json`):
 * which slots read each token, without the properties. An element that has no
 * slot is not a slot, so it is left out.
 */
export function buildTokenSlots(tokenMap: TokenMap): TokenSlots {
	const entries = Object.entries(tokenMap).flatMap(([token, bySlot]) => {
		const slots = Object.keys(bySlot)
			.filter((slot) => slot !== UNSLOTTED_LABEL)
			.sort();
		return slots.length === 0 ? [] : [[token, slots.join(SLOT_SEPARATOR)]];
	});
	return Object.fromEntries(entries);
}
