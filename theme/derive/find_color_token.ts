import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';
import type { ColorToken } from '#theme/token_types.ts';

export function findColorToken(name: string): ColorToken {
	const token = TOKEN_MANIFEST.find(
		(candidate) => candidate.type === 'color' && candidate.name === name
	);
	if (token?.type !== 'color') throw new Error(`No colour token ${name}.`);
	return token;
}
