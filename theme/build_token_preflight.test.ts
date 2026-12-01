import { expect, test } from 'vitest';

import { buildTokenPreflight } from '#theme/build_token_preflight.ts';
import type {
	BaseColorToken,
	SchemeToken,
	ValueToken,
} from '#theme/token_types.ts';

function buildColorToken(
	overrides: Partial<BaseColorToken> = {}
): BaseColorToken {
	return {
		type: 'color',
		family: 'color',
		kind: 'contract',
		origin: 'base',
		name: '--ms-color-primary',
		description: 'Test colour.',
		light: { palette: 'blue', shade: 600 },
		dark: { palette: 'blue', shade: 500 },
		...overrides,
	};
}

function buildSchemeToken(): SchemeToken {
	return {
		type: 'scheme',
		family: 'color-scheme',
		kind: 'internal',
		name: '--ms-color-scheme',
		description: 'Test scheme.',
		light: 'light',
		dark: 'dark',
	};
}

function buildValueToken(): ValueToken {
	return {
		type: 'value',
		family: 'spacing',
		kind: 'contract',
		name: '--ms-spacing',
		genericName: '--spacing',
		description: 'Test spacing.',
		value: '0.25rem',
	};
}

test('should declare both sources and map the resolved token to the light one under :where(:root)', () => {
	const css = buildTokenPreflight([buildColorToken()]);
	const rootBlock = css.slice(0, css.indexOf(':where(.dark)'));

	expect(rootBlock).toContain(':where(:root){');
	expect(rootBlock).toContain('--ms-light-color-primary:oklch(');
	expect(rootBlock).toContain('--ms-dark-color-primary:oklch(');
	expect(rootBlock).toContain(
		'--ms-color-primary:var(--ms-light-color-primary);'
	);
});

test('should remap resolved tokens to their dark source under :where(.dark), after :root', () => {
	const css = buildTokenPreflight([buildColorToken(), buildSchemeToken()]);
	const darkBlock = css.slice(css.indexOf(':where(.dark)'));

	expect(css.indexOf(':where(:root)')).toBeLessThan(
		css.indexOf(':where(.dark)')
	);
	expect(darkBlock).toContain(
		'--ms-color-primary:var(--ms-dark-color-primary);'
	);
	expect(darkBlock).toContain('--ms-color-scheme:dark;');
});

test('should give a mode value token a source per mode and resolve it like a colour', () => {
	const css = buildTokenPreflight([
		{
			type: 'mode-value',
			family: 'shadow',
			kind: 'contract',
			name: '--ms-shadow-floating',
			description: 'Test shadow.',
			light: '0 1px #000',
			dark: '0 2px #fff',
		},
	]);
	const rootBlock = css.slice(0, css.indexOf(':where(.dark)'));
	const darkBlock = css.slice(css.indexOf(':where(.dark)'));

	expect(rootBlock).toContain('--ms-light-shadow-floating:0 1px #000;');
	expect(rootBlock).toContain('--ms-dark-shadow-floating:0 2px #fff;');
	expect(rootBlock).toContain(
		'--ms-shadow-floating:var(--ms-light-shadow-floating);'
	);
	expect(darkBlock).toContain(
		'--ms-shadow-floating:var(--ms-dark-shadow-floating);'
	);
});

test('should declare the mode-less tokens and the light colour scheme on :root only', () => {
	const css = buildTokenPreflight([buildValueToken(), buildSchemeToken()]);
	const rootBlock = css.slice(0, css.indexOf(':where(.dark)'));
	const darkBlock = css.slice(css.indexOf(':where(.dark)'));

	expect(rootBlock).toContain('--ms-spacing:0.25rem;');
	expect(rootBlock).toContain('--ms-color-scheme:light;');
	expect(darkBlock).not.toContain('--ms-spacing');
});

test('should point an alias to the source of the token it aliases in the same mode', () => {
	const css = buildTokenPreflight([
		buildColorToken({
			name: '--ms-color-neutral-ink',
			light: { aliasOf: '--ms-color-ink-muted' },
			dark: { aliasOf: '--ms-color-ink-muted' },
		}),
	]);

	expect(css).toContain(
		'--ms-light-color-neutral-ink:var(--ms-light-color-ink-muted);'
	);
	expect(css).toContain(
		'--ms-dark-color-neutral-ink:var(--ms-dark-color-ink-muted);'
	);
});
