import { compositeOver } from '#theme/derive/composite_over.ts';
import { getContrastRatio } from '#theme/derive/contrast_ratio.ts';
import { deriveTokenColor } from '#theme/derive/derive_token_color.ts';
import type { OklabColor } from '#theme/derive/oklab_color.ts';
import { parseColor } from '#theme/derive/parse_color.ts';
import { readDefaultColor } from '#theme/derive/read_default_color.ts';
import {
	colorTokenName,
	getModeSourceName,
	type ColorMode,
} from '#theme/token_names.ts';

export type ContrastPairType =
	| 'on-tone'
	| 'on-fixed'
	| 'on-selected'
	| 'ink'
	| 'tone-ink'
	| 'selected-ink'
	| 'focus'
	| 'selected';

export type ContrastPair = {
	readonly type: ContrastPairType;
	readonly foreground: string;
	readonly background: string;
	readonly ratio: number;
};

/** Text takes 4.5:1; a ring, a fill that marks a state or a mark drawn on it 3:1 (WCAG 1.4.3 and 1.4.11). */
export const MINIMUM_RATIOS: Readonly<Record<ContrastPairType, number>> = {
	'on-tone': 4.5,
	'on-fixed': 4.5,
	'on-selected': 3,
	ink: 4.5,
	'tone-ink': 4.5,
	'selected-ink': 4.5,
	focus: 3,
	selected: 3,
};

const TONES = [
	'primary',
	'neutral',
	'info',
	'danger',
	'success',
	'warning',
] as const;
const SURFACES = ['surface', 'surface-overlay'] as const;
const INKS = ['ink', 'ink-muted', 'ink-subtle'] as const;
const AVATAR_PAIRS = [1, 2, 3, 4, 5, 6].map(
	(position) => [`on-avatar-${position}`, `avatar-${position}`] as const
);
const FIXED_PAIRS = [
	['on-surface-inverse', 'surface-inverse'],
	['on-highlight', 'highlight'],
	...AVATAR_PAIRS,
] as const;

type Reader = (role: string) => OklabColor;

function createReader(
	declarations: ReadonlyMap<string, string>,
	mode: ColorMode
): Reader {
	const readBase = (baseName: string): OklabColor => {
		const written = declarations.get(getModeSourceName(baseName, mode));
		return written === undefined
			? readDefaultColor(baseName, mode)
			: parseColor(written);
	};
	return (role) => deriveTokenColor(colorTokenName(role), mode, readBase);
}

function pair(
	type: ContrastPairType,
	foreground: string,
	background: string,
	ratio: number
): ContrastPair {
	return { type, foreground, background, ratio };
}

function measureOnTone(read: Reader, tone: string): ContrastPair[] {
	const states =
		tone === 'neutral' ? ['', '-hover'] : ['', '-hover', '-active'];
	const pairs = states.map((state) =>
		pair(
			'on-tone',
			`on-${tone}`,
			`${tone}${state}`,
			getContrastRatio(read(`on-${tone}`), read(`${tone}${state}`))
		)
	);
	if (tone !== 'neutral') return pairs;
	return [
		...pairs,
		pair(
			'on-tone',
			'on-neutral-active',
			'neutral-active',
			getContrastRatio(read('on-neutral-active'), read('neutral-active'))
		),
	];
}

function measureOnSurfaces(
	read: Reader,
	type: ContrastPairType,
	foreground: string,
	surfaces: readonly string[]
): ContrastPair[] {
	return surfaces.map((surface) =>
		pair(
			type,
			foreground,
			surface,
			getContrastRatio(read(foreground), read(surface))
		)
	);
}

function measureOnTint(
	read: Reader,
	type: ContrastPairType,
	foreground: string,
	tint: string
): ContrastPair[] {
	return SURFACES.map((surface) => {
		const backdrop = read(surface);
		return pair(
			type,
			foreground,
			`${tint} on ${surface}`,
			getContrastRatio(read(foreground), compositeOver(read(tint), backdrop))
		);
	});
}

/**
 * The contrast of the pairs of a theme that carry text or mark a state, in a
 * mode: what a browser shows once `derive.css` has computed the derived
 * colours from the bases the theme sets. A translucent tint is read over the
 * surface it sits on.
 */
export function measureThemeContrast(
	declarations: ReadonlyMap<string, string>,
	mode: ColorMode
): ContrastPair[] {
	const read = createReader(declarations, mode);
	return [
		...TONES.flatMap((tone) => measureOnTone(read, tone)),
		...FIXED_PAIRS.map(([foreground, background]) =>
			pair(
				'on-fixed',
				foreground,
				background,
				getContrastRatio(read(foreground), read(background))
			)
		),
		pair(
			'on-selected',
			'on-selected',
			'selected',
			getContrastRatio(read('on-selected'), read('selected'))
		),
		pair(
			'on-selected',
			'on-selected',
			'neutral-strong',
			getContrastRatio(read('on-selected'), read('neutral-strong'))
		),
		...INKS.flatMap((ink) => measureOnSurfaces(read, 'ink', ink, SURFACES)),
		...TONES.flatMap((tone) => [
			...measureOnSurfaces(read, 'tone-ink', `${tone}-ink`, SURFACES),
			...measureOnTint(read, 'tone-ink', `${tone}-ink`, `${tone}-soft`),
		]),
		...measureOnSurfaces(read, 'selected-ink', 'selected-ink', SURFACES),
		...measureOnTint(read, 'selected-ink', 'selected-ink', 'selected-soft'),
		...measureOnSurfaces(read, 'focus', 'focus', SURFACES),
		...measureOnSurfaces(read, 'selected', 'selected', SURFACES),
	];
}
