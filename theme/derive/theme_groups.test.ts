import { expect, test } from 'vitest';

import { listGroupMembers } from '#theme/derive/list_group_members.ts';
import { THEME_GROUP_BASES } from '#theme/derive/theme_group_bases.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';
import type { ColorToken } from '#theme/token_types.ts';
import type { UIThemeGroup } from '#types/theme_group';

const COLOR_TOKENS: readonly ColorToken[] = TOKEN_MANIFEST.filter(
	(token) => token.type === 'color'
);

function listMemberNames(group: UIThemeGroup): readonly string[] {
	return (listGroupMembers(COLOR_TOKENS).get(group) ?? []).map(
		({ name }) => name
	);
}

test('should put every derived colour token in exactly one group, the same in both modes', () => {
	const members = listGroupMembers(COLOR_TOKENS);

	const groupedNames = Array.from(members.values()).flatMap((tokens) =>
		tokens.map(({ name }) => name)
	);
	const derivedNames = COLOR_TOKENS.filter(
		({ origin }) => origin === 'derived'
	).map(({ name }) => name);

	expect(groupedNames.toSorted()).toEqual(derivedNames.toSorted());
});

test('should name a group after a base colour token that exists', () => {
	const baseNames = new Set(
		COLOR_TOKENS.filter(({ origin }) => origin === 'base').map(
			({ name }) => name
		)
	);

	expect(
		Object.values(THEME_GROUP_BASES).every((name) => baseNames.has(name))
	).toBe(true);
});

test('should recompute with the danger group the focus ring of an invalid field', () => {
	expect(listMemberNames('danger')).toContain('--ms-color-focus-invalid');
});

test('should follow ink-muted and border-strong with the neutral ink and border', () => {
	expect(listMemberNames('ink')).toEqual([
		'--ms-color-neutral-ink',
		'--ms-color-ink-muted',
		'--ms-color-ink-subtle',
	]);
	expect(listMemberNames('border')).toEqual([
		'--ms-color-neutral-border',
		'--ms-color-border-strong',
		'--ms-color-border-overlay',
		'--ms-color-scrollbar',
		'--ms-color-scrollbar-hover',
	]);
});

test('should read the text on the pressed neutral fill from the neutral group', () => {
	expect(listMemberNames('neutral')).toContain('--ms-color-on-neutral-active');
});

test('should leave the light tints of every tone out of the surface group', () => {
	expect(listMemberNames('surface')).toEqual(['--ms-color-focus-offset']);
});

test('should recompute the three selection shades with the selected group', () => {
	expect(listMemberNames('selected')).toEqual([
		'--ms-color-selected-ink',
		'--ms-color-selected-soft',
		'--ms-color-item-active',
	]);
});
