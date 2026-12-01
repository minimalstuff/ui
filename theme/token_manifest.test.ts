import { theme } from '@unocss/preset-wind4/theme';
import { expect, test } from 'vitest';

import { resolvePaletteColor } from '#theme/resolve_palette_color.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';
import type {
	ColorToken,
	ModeValueToken,
	Token,
	ValueToken,
} from '#theme/token_types.ts';

const EXPECTED_COLOR_TOKEN_COUNT = 78;
const EXPECTED_BASE_COLOR_TOKEN_COUNT = 24;

function listColorTokens(): readonly ColorToken[] {
	return TOKEN_MANIFEST.filter((token) => token.type === 'color');
}

function findValueToken(name: string): ValueToken {
	const token = TOKEN_MANIFEST.find(
		(candidate) => candidate.type === 'value' && candidate.name === name
	);
	if (token?.type !== 'value') throw new Error(`No value token ${name}.`);
	return token;
}

function findModeValueToken(name: string): ModeValueToken {
	const token = TOKEN_MANIFEST.find(
		(candidate) => candidate.type === 'mode-value' && candidate.name === name
	);
	if (token?.type !== 'mode-value') throw new Error(`No mode token ${name}.`);
	return token;
}

function isNamespaced(token: Token): boolean {
	return token.name.startsWith('--ms-');
}

test('should declare the 78 colour tokens of the contract, 24 of them base', () => {
	const colorTokens = listColorTokens();

	expect(colorTokens).toHaveLength(EXPECTED_COLOR_TOKEN_COUNT);
	expect(colorTokens.filter((token) => token.origin === 'base')).toHaveLength(
		EXPECTED_BASE_COLOR_TOKEN_COUNT
	);
});

test('should name every token with a unique --ms- custom property', () => {
	const names = TOKEN_MANIFEST.map((token) => token.name);

	expect(new Set(names).size).toBe(names.length);
	expect(TOKEN_MANIFEST.every(isNamespaced)).toBe(true);
});

test('should resolve every palette reference of every colour token', () => {
	const references = listColorTokens().flatMap((token) => [
		token.light,
		token.dark,
	]);

	expect(() =>
		references.forEach((reference) => {
			if ('palette' in reference) resolvePaletteColor(reference);
		})
	).not.toThrow();
});

test('should alias only colour tokens that exist', () => {
	const colorNames = new Set(listColorTokens().map((token) => token.name));
	const aliasTargets = listColorTokens().flatMap((token) =>
		[token.light, token.dark].flatMap((reference) =>
			'aliasOf' in reference ? [reference.aliasOf] : []
		)
	);

	expect(aliasTargets.length).toBeGreaterThan(0);
	expect(aliasTargets.every((target) => colorNames.has(target))).toBe(true);
});

test('should render a translucent palette colour as an oklab mix over transparent', () => {
	expect(resolvePaletteColor({ palette: 'blue', shade: 500, alpha: 10 })).toBe(
		`color-mix(in oklab, ${resolvePaletteColor({ palette: 'blue', shade: 500 })} 10%, transparent)`
	);
});

const RADIUS_FAMILY_DEFAULTS: readonly (readonly [string, string])[] = [
	['control', 'var(--ms-radius-md)'],
	['selector', 'var(--ms-radius-sm)'],
	['item', 'var(--ms-radius-none)'],
	['floating', 'var(--ms-radius-md)'],
	['panel', 'var(--ms-radius-lg)'],
	['dialog', 'var(--ms-radius-xl)'],
	['tag', 'var(--ms-radius-md)'],
	['mark', 'var(--ms-radius-sm)'],
	['pill', 'calc(infinity * 1px)'],
	['edge', 'var(--ms-radius-none)'],
];

test.each(RADIUS_FAMILY_DEFAULTS)(
	'should point the %s radius family at the rendering of today',
	(family, value) => {
		expect(findValueToken(`--ms-radius-${family}`).value).toBe(value);
	}
);

test.each([
	[
		'--ms-shadow-raised',
		'0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
	],
	[
		'--ms-shadow-floating',
		'0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
	],
	['--ms-shadow-dialog', '0 25px 50px -12px rgb(0 0 0 / 0.25)'],
])('should give both modes of %s the shadow of today', (name, shadow) => {
	const token = findModeValueToken(name);

	expect(token).toMatchObject({ light: shadow, dark: shadow });
});

test('should keep the shadows presetWind4 renders for shadow, shadow-lg and shadow-2xl', () => {
	expect(
		[theme.shadow.DEFAULT, theme.shadow.lg, theme.shadow['2xl']].map((shadow) =>
			[shadow].flat().join(', ')
		)
	).toEqual([
		findModeValueToken('--ms-shadow-raised').light,
		findModeValueToken('--ms-shadow-floating').light,
		findModeValueToken('--ms-shadow-dialog').light,
	]);
});

test.each([
	['--ms-font-family', 'inherit'],
	['--ms-heading-font-family', 'var(--ms-font-family)'],
	['--ms-heading-font-weight', 'var(--ms-font-weight-medium)'],
	['--ms-heading-font-size', 'var(--ms-font-size-base)'],
	['--ms-heading-line-height', 'var(--ms-line-height-base)'],
	['--ms-heading-letter-spacing', 'var(--ms-letter-spacing-tight)'],
])('should default %s to the typography of today', (name, value) => {
	expect(findValueToken(name).value).toBe(value);
});

test.each([
	['--ms-duration-instant', '75ms'],
	['--ms-duration-fast', '150ms'],
	['--ms-duration-normal', '200ms'],
	['--ms-duration-slow', '250ms'],
	['--ms-enter-scale', '.95'],
	['--ms-enter-offset', '.25rem'],
])('should default %s to the motion of today', (name, value) => {
	expect(findValueToken(name).value).toBe(value);
});

test.each([
	['--ms-backdrop-filter', 'blur(12px)'],
	['--ms-floating-backdrop-filter', 'blur(8px)'],
	['--ms-disabled-opacity', '.5'],
	['--ms-divider-opacity', '40%'],
	['--ms-press-scale', '.95'],
])('should default %s to the effect of today', (name, value) => {
	expect(findValueToken(name).value).toBe(value);
});

test.each([
	['--ms-border-width', '1px'],
	['--ms-border-width-thick', '2px'],
	['--ms-focus-width', '2px'],
	['--ms-focus-offset-width', '2px'],
])('should default %s to the width of today', (name, value) => {
	expect(findValueToken(name).value).toBe(value);
});

test('should keep the values presetWind4 emits for scale tokens', () => {
	expect(findValueToken('--ms-radius-md').value).toBe(theme.radius.md);
	expect(findValueToken('--ms-radius-xl').value).toBe(theme.radius.xl);
	expect(findValueToken('--ms-spacing').value).toBe(theme.spacing.DEFAULT);
	expect(findValueToken('--ms-font-size-sm').value).toBe(
		theme.text.sm.fontSize
	);
	expect(findValueToken('--ms-font-weight-semibold').value).toBe(
		theme.fontWeight.semibold
	);
	expect(findValueToken('--ms-line-height-relaxed').value).toBe(
		theme.leading.relaxed
	);
	expect(findValueToken('--ms-letter-spacing-tight').value).toBe(
		theme.tracking.tight
	);
	expect(findValueToken('--ms-ease-out').value).toBe(theme.ease.out);
	expect(findValueToken('--ms-container-2xl').value).toBe(
		theme.container['2xl']
	);
	expect(findValueToken('--ms-reset-font-family').value).toBe(theme.font.sans);
	expect(findValueToken('--ms-reset-mono-font-family').value).toBe(
		theme.font.mono
	);
	expect(findValueToken('--ms-default-transition-duration').value).toBe(
		'var(--ms-duration-fast)'
	);
	expect(findValueToken('--ms-duration-fast').value).toBe(
		theme.default.transition.duration
	);
	expect(findValueToken('--ms-default-transition-timing-function').value).toBe(
		'var(--ms-ease-in-out)'
	);
	expect(findValueToken('--ms-ease-in-out').value).toBe(
		theme.default.transition.timingFunction
	);
});
