import { aliasOf, plain, shade } from '#theme/color_references.ts';
import { colorTokenName } from '#theme/token_names.ts';
import type {
	ColorReference,
	ColorToken,
	TokenOrigin,
} from '#theme/token_types.ts';

type ModePair = readonly [light: ColorReference, dark: ColorReference];

type ToneRole = {
	readonly suffix: string;
	readonly origin: TokenOrigin;
	readonly description: string;
	readonly defaults: ModePair;
};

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

function buildAccentTone(
	tone: string,
	palette: string,
	solidShade: number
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
				origin: 'derived',
				description: descriptions.hover,
				defaults: [
					shade(palette, solidShade + 100),
					shade(palette, solidShade + 100),
				],
			},
			{
				suffix: 'active',
				origin: 'derived',
				description: descriptions.active,
				defaults: [
					shade(palette, solidShade + 200),
					shade(palette, solidShade + 200),
				],
			},
			{
				suffix: 'ink',
				origin: 'derived',
				description: descriptions.ink,
				defaults: [shade(palette, 700), shade(palette, 300)],
			},
			{
				suffix: 'border',
				origin: 'derived',
				description: descriptions.border,
				defaults: [shade(palette, 300), shade(palette, 800)],
			},
			{
				suffix: 'soft',
				origin: 'derived',
				description: descriptions.soft,
				defaults: [
					shade(palette, 50),
					shade(palette, 500, SOFT_TINT_ALPHAS.soft),
				],
			},
			{
				suffix: 'soft-hover',
				origin: 'derived',
				description: descriptions['soft-hover'],
				defaults: [
					shade(palette, 100),
					shade(palette, 500, SOFT_TINT_ALPHAS.softHover),
				],
			},
			{
				suffix: 'soft-active',
				origin: 'derived',
				description: descriptions['soft-active'],
				defaults: [
					shade(palette, 200),
					shade(palette, 500, SOFT_TINT_ALPHAS.softActive),
				],
			},
		],
	};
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
			origin: 'derived',
			description: 'Hover state of the solid neutral fill.',
			defaults: [shade('gray', 300), shade('gray', 500)],
		},
		{
			suffix: 'active',
			origin: 'derived',
			description: 'Pressed state of the solid neutral fill.',
			defaults: [shade('gray', 400), shade('gray', 400)],
		},
		{
			suffix: 'ink',
			origin: 'derived',
			description: 'Neutral text and icons on a surface (same as ink-muted).',
			defaults: [
				aliasOf(colorTokenName('ink-muted')),
				aliasOf(colorTokenName('ink-muted')),
			],
		},
		{
			suffix: 'border',
			origin: 'derived',
			description: 'Neutral outline border (same as border-strong).',
			defaults: [
				aliasOf(colorTokenName('border-strong')),
				aliasOf(colorTokenName('border-strong')),
			],
		},
		{
			suffix: 'soft',
			origin: 'derived',
			description:
				'Soft neutral fill: subtle variant, outline and ghost hover, menu hover, chips.',
			defaults: [shade('gray', 100), shade('gray', 700, 50)],
		},
		{
			suffix: 'soft-hover',
			origin: 'derived',
			description: 'Hover state of the soft neutral fill.',
			defaults: [shade('gray', 200), shade('gray', 600, 50)],
		},
		{
			suffix: 'soft-active',
			origin: 'derived',
			description: 'Pressed state of the soft neutral fill.',
			defaults: [shade('gray', 300), shade('gray', 600, 80)],
		},
	],
};

function toColorToken(
	role: string,
	details: Omit<ToneRole, 'suffix'>
): ColorToken {
	return {
		type: 'color',
		family: 'color',
		kind: 'contract',
		name: colorTokenName(role),
		origin: details.origin,
		description: details.description,
		light: details.defaults[0],
		dark: details.defaults[1],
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
	description:
		'Text, icons and pressed ring placed on the pressed solid neutral fill.',
	defaults: [shade('gray', 900), shade('gray', 900)],
});

export const TONE_COLOR_TOKENS: readonly ColorToken[] = [
	...buildToneTokens(
		buildAccentTone('primary', 'blue', 600),
		WHITE_ON_BOTH_MODES
	),
	...buildToneTokens(NEUTRAL_TONE, [shade('gray', 900), shade('gray', 100)]),
	ON_NEUTRAL_ACTIVE_TOKEN,
	...buildToneTokens(buildAccentTone('info', 'blue', 600), WHITE_ON_BOTH_MODES),
	...buildToneTokens(
		buildAccentTone('danger', 'red', 600),
		WHITE_ON_BOTH_MODES
	),
	...buildToneTokens(
		buildAccentTone('success', 'green', 700),
		WHITE_ON_BOTH_MODES
	),
	...buildToneTokens(
		buildAccentTone('warning', 'yellow', 700),
		WHITE_ON_BOTH_MODES
	),
];
