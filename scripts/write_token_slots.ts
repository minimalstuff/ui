import { readFile, writeFile } from 'node:fs/promises';

import type { TokenMap } from '#node-scripts/build_token_map.ts';
import { buildTokenSlots } from '#node-scripts/build_token_slots.ts';
import { TOKEN_SLOTS_PATH } from '#node-scripts/read_token_slots.ts';

const TOKEN_MAP_PATH = '.cache/style-check/token_map.json';

/**
 * Refreshes `theme/token_slots.json` from the token map a complete
 * `pnpm style:check` wrote, without running the check again.
 */
async function main(): Promise<void> {
	const tokenMap = JSON.parse(
		await readFile(TOKEN_MAP_PATH, 'utf8')
	) as TokenMap;
	const tokenSlots = buildTokenSlots(tokenMap);
	await writeFile(
		TOKEN_SLOTS_PATH,
		`${JSON.stringify(tokenSlots, null, '\t')}\n`
	);
	console.log(
		`${Object.keys(tokenSlots).length} tokens written to ${TOKEN_SLOTS_PATH}`
	);
}

if (import.meta.main) {
	await main();
}
