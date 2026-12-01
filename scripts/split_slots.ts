import { SLOT_SEPARATOR } from '#node-scripts/build_token_slots.ts';

/** The slot names of one line of the committed token slots. */
export function splitSlots(slots: string | undefined): string[] {
	return slots === undefined || slots === '' ? [] : slots.split(SLOT_SEPARATOR);
}
