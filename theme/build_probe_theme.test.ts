import { expect, test } from 'vitest';

import { buildProbeTheme } from '#theme/build_probe_theme.ts';
import { buildTokenPreflight } from '#theme/build_token_preflight.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

const DECLARATION = /^\t(--[\w-]+):(.*);$/;
const HUE = /^oklch\([\d.]+ [\d.]+ ([\d.]+)\)$/;

function listDefaultDeclarations(): Map<string, string[]> {
	const declarations = new Map<string, string[]>();
	for (const line of buildTokenPreflight(TOKEN_MANIFEST).split('\n')) {
		const match = DECLARATION.exec(line);
		if (match) {
			declarations.set(match[1], [
				...(declarations.get(match[1]) ?? []),
				match[2],
			]);
		}
	}
	return declarations;
}

const probeTheme = buildProbeTheme(TOKEN_MANIFEST);

test('should probe every token of the manifest but the runtime variables', () => {
	const probedTokens = new Set(probeTheme.entries.map(({ token }) => token));
	const runtimeTokens = TOKEN_MANIFEST.filter(
		(token) => token.type === 'listed' && token.kind === 'runtime'
	).map(({ name }) => name);

	expect(probeTheme.unprobedTokens).toEqual(runtimeTokens);
	expect(probedTokens.size + runtimeTokens.length).toBe(TOKEN_MANIFEST.length);
});

test('should set every mode source of a colour and of a shadow, one per mode', () => {
	const sources = probeTheme.entries.filter(({ mode }) => mode !== undefined);

	expect(
		sources.every(({ property }) => /^--ms-(?:light|dark)-/.test(property))
	).toBe(true);
	expect(sources.filter(({ mode }) => mode === 'light')).toHaveLength(
		sources.filter(({ mode }) => mode === 'dark').length
	);
});

test('should never give a property the value it has by default', () => {
	const defaults = listDefaultDeclarations();

	const unchanged = probeTheme.entries
		.filter(({ property, value }) => defaults.get(property)?.includes(value))
		.map(({ property }) => property);

	expect(unchanged).toEqual([]);
});

test('should give each colour token its own hue', () => {
	const hues = probeTheme.entries
		.filter(({ kind, mode }) => kind === 'color' && mode === 'light')
		.map(({ value }) => HUE.exec(value)?.[1]);

	expect(hues).not.toContain(undefined);
	expect(new Set(hues).size).toBe(hues.length);
});

test('should give every entry a value that no other entry has', () => {
	const keys = probeTheme.entries.map(({ value }) => value);

	expect(new Set(keys).size).toBe(keys.length);
});

test('should declare every entry on :root', () => {
	expect(probeTheme.css.startsWith(':root{')).toBe(true);
	for (const { property, value } of probeTheme.entries) {
		expect(probeTheme.css).toContain(`${property}:${value};`);
	}
});
