import { aliasOf, plain, shade } from '#theme/color_references.ts';
import type { AccentRole } from '#theme/derive/accent_role.ts';
import { bindRecipes } from '#theme/derive/bind_recipes.ts';
import { DANGER_RECIPES } from '#theme/derive/danger_recipes.ts';
import type { ModeRecipes } from '#theme/derive/derivation_recipes.ts';
import type { ModeDerivations } from '#theme/derive/derivation_types.ts';
import { NEUTRAL_RECIPES } from '#theme/derive/neutral_recipes.ts';
import { PRIMARY_RECIPES } from '#theme/derive/primary_recipes.ts';
import { SUCCESS_RECIPES } from '#theme/derive/success_recipes.ts';
import { surfaceDerivation } from '#theme/derive/surface_derivation.ts';
import { WARNING_RECIPES } from '#theme/derive/warning_recipes.ts';
import { colorTokenName } from '#theme/token_names.ts';
import type { ColorReference, ColorToken } from '#theme/token_types.ts';

type ModePair = readonly [light: ColorReference, dark: ColorReference];

type RoleOrigin =
	| { readonly origin: 'base' }
	| { readonly origin: 'derived'; readonly derivation: ModeDerivations };

type RoleDetails = RoleOrigin & {
	readonly description: string;
	readonly defaults: ModePair;
};

type ToneRole = RoleDetails & { readonly suffix: string };

type ToneDefinition = {
	readonly tone: string;
	readonly roles: readonly ToneRole[];
};

const SOFT_TINT_ALPHAS = { soft: 10, softHover: 20, softActive: 30 } as const;

function describeRoles(tone: string): Record<string, string> {
	return {
		'': `Solid ${tone} fill.`,
		hover: `Hover state of the solid ${tone} fill.`,
		active: `Pressed state of the solid ${tone} fill.`,
		ink: `${tone} text and icons on a surface.`,
		border: `${tone} outline and alert border.`,
		soft: `Soft ${tone} fill: subtle variant, alerts, outline and ghost hover.`,
		'soft-hover': `Hover state of the soft ${tone} fill.`,
		'soft-active': `Pressed state of the soft ${tone} fill.`,
	};
}

function derived(
	tone: string,
	recipes: Readonly<ModeRecipes>
): { origin: 'derived'; derivation: ModeDerivations } {
	return {
		origin: 'derived',
		derivation: bindRecipes(colorTokenName(tone), recipes),
	};
}

function buildAccentTone(
	tone: string,
	palette: string,
	solidShade: number,
	recipes: Readonly<Record<AccentRole, ModeRecipes>>
): ToneDefinition {
	const descriptions = describeRoles(tone);
	return {
		tone,
		roles: [
			{
				suffix: '',
				origin: 'base',
				description: descriptions[''],
				defaults: [shade(palette, solidShade), shade(palette, solidShade)],
			},
			{
				suffix: 'hover',
				...derived(tone, recipes.hover),
				description: descriptions.hover,
				defaults: [
					shade(palette, solidShade + 100),
					shade(palette, solidShade + 100),
				],
			},
			{
				suffix: 'active',
				...derived(tone, recipes.active),
				description: descriptions.active,
				defaults: [
					shade(palette, solidShade + 200),
					shade(palette, solidShade + 200),
				],
			},
			{
				suffix: 'ink',
				...derived(tone, recipes.ink),
				description: descriptions.ink,
				defaults: [shade(palette, 700), shade(palette, 300)],
			},
			{
				suffix: 'border',
				...derived(tone, recipes.border),
				description: descriptions.border,
				defaults: [shade(palette, 300), shade(palette, 800)],
			},
			{
				suffix: 'soft',
				...derived(tone, recipes.soft),
				description: descriptions.soft,
				defaults: [
					shade(palette, 50),
					shade(palette, 500, SOFT_TINT_ALPHAS.soft),
				],
			},
			{
				suffix: 'soft-hover',
				...derived(tone, recipes['soft-hover']),
				description: descriptions['soft-hover'],
				defaults: [
					shade(palette, 100),
					shade(palette, 500, SOFT_TINT_ALPHAS.softHover),
				],
			},
			{
				suffix: 'soft-active',
				...derived(tone, recipes['soft-active']),
				description: descriptions['soft-active'],
				defaults: [
					shade(palette, 200),
					shade(palette, 500, SOFT_TINT_ALPHAS.softActive),
				],
			},
		],
	};
}

function aliasDerivation(sourceRole: string): ModeDerivations {
	const alias = { kind: 'alias', source: colorTokenName(sourceRole) } as const;
	return { light: alias, dark: alias };
}

const NEUTRAL_TONE: ToneDefinition = {
	tone: 'neutral',
	roles: [
		{
			suffix: '',
			origin: 'base',
			description: 'Solid neutral fill.',
			defaults: [shade('gray', 200), shade('gray', 600)],
		},
		{
			suffix: 'hover',
			...derived('neutral', NEUTRAL_RECIPES.hover),
			description: 'Hover state of the solid neutral fill.',
			defaults: [shade('gray', 300), shade('gray', 500)],
		},
		{
			suffix: 'active',
			...derived('neutral', NEUTRAL_RECIPES.active),
			description: 'Pressed state of the solid neutral fill.',
			defaults: [shade('gray', 400), shade('gray', 400)],
		},
		{
			suffix: 'strong',
			origin: 'base',
			description:
				'Medium neutral fill that keeps 3:1 against the thumb or mark drawn on it: the off Switch track.',
			defaults: [shade('gray', 500), shade('gray', 600)],
		},
		{
			suffix: 'ink',
			origin: 'derived',
			derivation: aliasDerivation('ink-muted'),
			description: 'Neutral text and icons on a surface (same as ink-muted).',
			defaults: [
				aliasOf(colorTokenName('ink-muted')),
				aliasOf(colorTokenName('ink-muted')),
			],
		},
		{
			suffix: 'border',
			origin: 'derived',
			derivation: aliasDerivation('border-strong'),
			description: 'Neutral outline border (same as border-strong).',
			defaults: [
				aliasOf(colorTokenName('border-strong')),
				aliasOf(colorTokenName('border-strong')),
			],
		},
		{
			suffix: 'soft',
			...derived('neutral', NEUTRAL_RECIPES.soft),
			description:
				'Soft neutral fill: subtle variant, outline and ghost hover, menu hover, chips.',
			defaults: [shade('gray', 100), shade('gray', 700, 50)],
		},
		{
			suffix: 'soft-hover',
			...derived('neutral', NEUTRAL_RECIPES['soft-hover']),
			description: 'Hover state of the soft neutral fill.',
			defaults: [shade('gray', 200), shade('gray', 600, 50)],
		},
		{
			suffix: 'soft-active',
			...derived('neutral', NEUTRAL_RECIPES['soft-active']),
			description: 'Pressed state of the soft neutral fill.',
			defaults: [shade('gray', 300), shade('gray', 600, 80)],
		},
	],
};

function toColorToken(role: string, details: RoleDetails): ColorToken {
	const identity = {
		type: 'color',
		family: 'color',
		kind: 'contract',
		name: colorTokenName(role),
		description: details.description,
		light: details.defaults[0],
		dark: details.defaults[1],
	} as const;
	if (details.origin === 'base') return { ...identity, origin: 'base' };
	return {
		...identity,
		origin: 'derived',
		derivation: details.derivation,
	};
}

function buildToneTokens(
	definition: ToneDefinition,
	onToneDefaults: ModePair
): readonly ColorToken[] {
	const { tone } = definition;
	const onToneToken = toColorToken(`on-${tone}`, {
		origin: 'base',
		description: `Text, icons and pressed ring placed on the solid ${tone} fill.`,
		defaults: onToneDefaults,
	});
	const roleTokens = definition.roles.map((role) =>
		toColorToken(role.suffix ? `${tone}-${role.suffix}` : tone, role)
	);
	return [...roleTokens, onToneToken];
}

const WHITE_ON_BOTH_MODES: ModePair = [plain('white'), plain('white')];

const ON_NEUTRAL_ACTIVE_TOKEN: ColorToken = toColorToken('on-neutral-active', {
	origin: 'derived',
	derivation: surfaceDerivation('on-neutral-active'),
	description:
		'Text, icons and pressed ring placed on the pressed solid neutral fill.',
	defaults: [shade('gray', 900), shade('gray', 900)],
});

export const TONE_COLOR_TOKENS: readonly ColorToken[] = [
	...buildToneTokens(
		buildAccentTone('primary', 'blue', 600, PRIMARY_RECIPES),
		WHITE_ON_BOTH_MODES
	),
	...buildToneTokens(NEUTRAL_TONE, [shade('gray', 900), shade('gray', 100)]),
	ON_NEUTRAL_ACTIVE_TOKEN,
	...buildToneTokens(
		buildAccentTone('info', 'blue', 600, PRIMARY_RECIPES),
		WHITE_ON_BOTH_MODES
	),
	...buildToneTokens(
		buildAccentTone('danger', 'red', 600, DANGER_RECIPES),
		WHITE_ON_BOTH_MODES
	),
	...buildToneTokens(
		buildAccentTone('success', 'green', 700, SUCCESS_RECIPES),
		WHITE_ON_BOTH_MODES
	),
	...buildToneTokens(
		buildAccentTone('warning', 'yellow', 700, WARNING_RECIPES),
		WHITE_ON_BOTH_MODES
	),
];
