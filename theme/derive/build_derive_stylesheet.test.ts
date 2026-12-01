import postcss, { type Rule } from 'postcss';
import { expect, test } from 'vitest';

import { buildTokenPreflight } from '#theme/build_token_preflight.ts';
import { buildDeriveStylesheet } from '#theme/derive/build_derive_stylesheet.ts';
import { DERIVE_SUPPORTS_GUARD } from '#theme/derive/derive_supports_guard.ts';
import { THEME_GROUP_BASES } from '#theme/derive/theme_group_bases.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

const DERIVED_TOKEN_COUNT = 54;

function parseRules(): readonly Rule[] {
	const rules: Rule[] = [];
	postcss.parse(buildDeriveStylesheet(TOKEN_MANIFEST)).walkRules((rule) => {
		rules.push(rule);
	});
	return rules;
}

function listProperties(rule: Readonly<Rule>): readonly string[] {
	return rule.nodes.flatMap((node) =>
		node.type === 'decl' ? [node.prop] : []
	);
}

test('should put every rule behind the supports guard of the relative colour syntax', () => {
	const root = postcss.parse(buildDeriveStylesheet(TOKEN_MANIFEST));

	expect(root.nodes).toHaveLength(1);
	expect(root.nodes[0]).toMatchObject({
		type: 'atrule',
		name: 'supports',
		params: DERIVE_SUPPORTS_GUARD.replace('@supports ', ''),
	});
});

test('should recompute every derived source of both modes on html', () => {
	const htmlRule = parseRules().find(({ selector }) => selector === 'html');

	const properties = listProperties(htmlRule ?? postcss.rule());

	expect(properties).toHaveLength(DERIVED_TOKEN_COUNT * 2);
	expect(properties).toContain('--ms-light-color-primary-hover');
	expect(properties).toContain('--ms-dark-color-primary-hover');
});

test('should write two local rules per group on the resolved tokens', () => {
	const selectors = parseRules().map(({ selector }) => selector);

	for (const group of Object.keys(THEME_GROUP_BASES)) {
		expect(selectors).toContain(`:where([data-ms-theme~='${group}'])`);
		expect(selectors).toContain(
			`:where(.dark [data-ms-theme~='${group}'],.dark[data-ms-theme~='${group}'])`
		);
	}
});

test('should order every dark local rule after every light one', () => {
	const selectors = parseRules().map(({ selector }) => selector);
	const lastLight = selectors.findLastIndex((selector) =>
		selector.startsWith(':where([data-ms-theme')
	);
	const firstDark = selectors.findIndex((selector) =>
		selector.startsWith(':where(.dark')
	);

	expect(lastLight).toBeLessThan(firstDark);
});

test('should declare only resolved tokens in the local rules', () => {
	const localRules = parseRules().filter(({ selector }) =>
		selector.includes('data-ms-theme')
	);

	const properties = localRules.flatMap(listProperties);

	expect(
		properties.every((property) => property.startsWith('--ms-color-'))
	).toBe(true);
});

test('should leave the token preflight of style.css as it is', () => {
	const withoutDerivations = TOKEN_MANIFEST.map((token) => {
		if (token.type !== 'color' || token.origin !== 'derived') return token;
		const { derivation: _derivation, ...rest } = token;
		return { ...rest, origin: 'base' as const };
	});

	expect(buildTokenPreflight(withoutDerivations)).toBe(
		buildTokenPreflight(TOKEN_MANIFEST)
	);
});
