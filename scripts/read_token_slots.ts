import { readFile } from 'node:fs/promises';

import type { TokenSlots } from '#node-scripts/build_token_slots.ts';

export const TOKEN_SLOTS_PATH = 'theme/token_slots.json';

/** The committed token slots, which the Theme page of the docs site reads. */
export async function readTokenSlots(
	path: string = TOKEN_SLOTS_PATH
): Promise<TokenSlots> {
	return JSON.parse(await readFile(path, 'utf8')) as TokenSlots;
}
