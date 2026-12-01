import { describe, expect, test } from 'vitest';

import { buildThemeReference } from '#theme/reference/build_theme_reference.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';

const SLOTS_BY_TOKEN = { '--ms-color-primary': 'button icon-button' };

function findToken(name: string) {
	const token = buildThemeReference(TOKEN_MANIFEST, SLOTS_BY_TOKEN)
		.sections.flatMap((section) => section.tokens)
		.find((candidate) => candidate.name === name);
	if (token === undefined) throw new Error(`${name} is not in the reference`);
	return token;
}

describe('buildThemeReference', () => {
	test('should list every contract token of the manifest once', () => {
		const reference = buildThemeReference(TOKEN_MANIFEST, SLOTS_BY_TOKEN);

		const listed = reference.sections.flatMap((section) =>
			section.tokens.map(({ name }) => name)
		);

		const contract = TOKEN_MANIFEST.filter(
			({ kind, type }) => kind === 'contract' && type !== 'listed'
		).map(({ name }) => name);
		expect(listed.toSorted()).toEqual(contract.toSorted());
	});

	test('should give a base colour its default in both modes and the slots that read it', () => {
		expect(findToken('--ms-color-primary')).toMatchObject({
			nature: 'base',
			group: 'primary',
			isColor: true,
			light: 'oklch(54.6% 0.245 262.881)',
			dark: 'oklch(54.6% 0.245 262.881)',
			slots: ['button', 'icon-button'],
		});
	});

	test('should give a derived colour the group it is recomputed with', () => {
		expect(findToken('--ms-color-primary-hover')).toMatchObject({
			nature: 'derived',
			group: 'primary',
		});
	});

	test('should write an alias as the literal it ends on', () => {
		const neutralInk = findToken('--ms-color-neutral-ink');
		const inkMuted = findToken('--ms-color-ink-muted');

		expect(neutralInk.light).toBe(inkMuted.light);
		expect(neutralInk.dark).toBe(inkMuted.dark);
	});

	test('should give a token without modes one value and no dark one', () => {
		expect(findToken('--ms-radius-md')).toMatchObject({
			nature: 'plain',
			light: '0.375rem',
			isColor: false,
		});
		expect(findToken('--ms-radius-md').dark).toBeUndefined();
	});

	test('should mark the icons and give a shadow both modes', () => {
		expect(findToken('--ms-icon-close').isIcon).toBe(true);
		expect(findToken('--ms-shadow-raised').dark).toBeDefined();
	});

	test('should group the hooks by component with their fallback', () => {
		const { hookGroups } = buildThemeReference(TOKEN_MANIFEST, {});

		const kbd = hookGroups.find(({ component }) => component === 'Kbd');
		expect(kbd?.hooks).toContainEqual(
			expect.objectContaining({
				name: '--ms-kbd-bg',
				fallback: 'var(--ms-color-neutral-soft)',
			})
		);
	});
});
