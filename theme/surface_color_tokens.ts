import { plain, shade } from '#theme/color_references.ts';
import type { ModeDerivations } from '#theme/derive/derivation_types.ts';
import { surfaceDerivation } from '#theme/derive/surface_derivation.ts';
import { colorTokenName } from '#theme/token_names.ts';
import type { ColorReference, ColorToken } from '#theme/token_types.ts';

type SurfaceTokenDefinition = (
	| { readonly origin: 'base' }
	| { readonly origin: 'derived'; readonly derivation: ModeDerivations }
) & {
	readonly role: string;
	readonly light: ColorReference;
	readonly dark: ColorReference;
	readonly description: string;
};

type AvatarHue = {
	readonly hue: string;
	readonly lightFill: number;
	readonly darkFill: number;
	readonly hasWhiteInk: boolean;
};

/**
 * Alternating deep fills with white text and pale fills with dark text, so
 * neighbouring avatars differ in luminosity and not only in hue.
 */
const AVATAR_HUES: readonly AvatarHue[] = [
	{ hue: 'blue', lightFill: 700, darkFill: 600, hasWhiteInk: true },
	{ hue: 'amber', lightFill: 300, darkFill: 300, hasWhiteInk: false },
	{ hue: 'emerald', lightFill: 700, darkFill: 700, hasWhiteInk: true },
	{ hue: 'pink', lightFill: 300, darkFill: 300, hasWhiteInk: false },
	{ hue: 'violet', lightFill: 700, darkFill: 600, hasWhiteInk: true },
	{ hue: 'cyan', lightFill: 300, darkFill: 300, hasWhiteInk: false },
];

const PALE_AVATAR_INK_SHADE = 950;

function buildAvatarDefinitions(): readonly SurfaceTokenDefinition[] {
	return AVATAR_HUES.flatMap(
		({ hue, lightFill, darkFill, hasWhiteInk }, index) => {
			const position = index + 1;
			const ink = hasWhiteInk
				? plain('white')
				: shade(hue, PALE_AVATAR_INK_SHADE);
			return [
				{
					role: `avatar-${position}`,
					origin: 'base',
					light: shade(hue, lightFill),
					dark: shade(hue, darkFill),
					description: `Fill of the automatic avatar colour ${position} (${hue}).`,
				},
				{
					role: `on-avatar-${position}`,
					origin: 'base',
					light: ink,
					dark: ink,
					description: `Initial on the automatic avatar colour ${position}.`,
				},
			] satisfies readonly SurfaceTokenDefinition[];
		}
	);
}

const SURFACE_TOKEN_DEFINITIONS: readonly SurfaceTokenDefinition[] = [
	{
		role: 'surface',
		origin: 'base',
		light: plain('white'),
		dark: shade('gray', 800),
		description: 'Controls, cards, checkboxes and option cards.',
	},
	{
		role: 'surface-overlay',
		origin: 'base',
		light: plain('white'),
		dark: shade('gray', 900),
		description:
			'Modal, drawer, bottom sheet, side panel, menus, popovers, listbox and toasts.',
	},
	{
		role: 'surface-inverse',
		origin: 'base',
		light: shade('gray', 900),
		dark: shade('gray', 100),
		description: 'Tooltip fill.',
	},
	{
		role: 'on-surface-inverse',
		origin: 'base',
		light: plain('white'),
		dark: shade('gray', 900),
		description: 'Tooltip text.',
	},
	{
		role: 'ink',
		origin: 'base',
		light: shade('gray', 900),
		dark: shade('gray', 100),
		description: 'Main text, headings and field values.',
	},
	{
		role: 'ink-muted',
		origin: 'derived',
		derivation: surfaceDerivation('ink-muted'),
		light: shade('gray', 700),
		dark: shade('gray', 300),
		description: 'Labels, neutral text and the app bar.',
	},
	{
		role: 'ink-subtle',
		origin: 'derived',
		derivation: surfaceDerivation('ink-subtle'),
		light: shade('gray', 600),
		dark: shade('gray', 400),
		description:
			'Descriptions, placeholders, modal body, inactive tabs and decorative icons.',
	},
	{
		role: 'border',
		origin: 'base',
		light: shade('gray', 200),
		dark: shade('gray', 700),
		description: 'Surface, card and tab borders.',
	},
	{
		role: 'border-strong',
		origin: 'derived',
		derivation: surfaceDerivation('border-strong'),
		light: shade('gray', 300),
		dark: shade('gray', 600),
		description: 'Control borders, border hover and the bottom sheet handle.',
	},
	{
		role: 'border-overlay',
		origin: 'derived',
		derivation: surfaceDerivation('border-overlay'),
		light: shade('gray', 100),
		dark: shade('gray', 800),
		description: 'Menu and popover borders, modal footer rule.',
	},
	{
		role: 'focus',
		origin: 'base',
		light: shade('blue', 500),
		dark: shade('blue', 500),
		description: 'Focus rings and outlines, active option outline.',
	},
	{
		role: 'focus-offset',
		origin: 'derived',
		derivation: surfaceDerivation('focus-offset'),
		light: plain('white'),
		dark: shade('gray', 900),
		description: 'Colour of the focus ring offset.',
	},
	{
		role: 'focus-invalid',
		origin: 'derived',
		derivation: surfaceDerivation('focus-invalid'),
		light: shade('red', 500),
		dark: shade('red', 500),
		description:
			'Focus ring of an invalid field or checkbox, and static error ring of an invalid switch (derived from danger).',
	},
	{
		role: 'selected',
		origin: 'base',
		light: shade('blue', 600),
		dark: shade('blue', 500),
		description:
			'Checked box, active switch, radio dot, option card border and tab indicator.',
	},
	{
		role: 'on-selected',
		origin: 'base',
		light: plain('white'),
		dark: plain('white'),
		description: 'Check mark, dash and switch thumb.',
	},
	{
		role: 'selected-ink',
		origin: 'derived',
		derivation: surfaceDerivation('selected-ink'),
		light: shade('blue', 700),
		dark: shade('blue', 300),
		description: 'Label of a checked option and current tab bar link.',
	},
	{
		role: 'selected-soft',
		origin: 'derived',
		derivation: surfaceDerivation('selected-soft'),
		light: shade('blue', 50),
		dark: shade('blue', 500, 20),
		description: 'Selected option card fill and current tab bar link fill.',
	},
	{
		role: 'item-active',
		origin: 'derived',
		derivation: surfaceDerivation('item-active'),
		light: shade('blue', 50),
		dark: shade('blue', 900, 40),
		description: 'Focused menu item and active listbox option.',
	},
	{
		role: 'highlight',
		origin: 'base',
		light: shade('yellow', 200),
		dark: shade('yellow', 800),
		description: 'Highlight fill.',
	},
	{
		role: 'on-highlight',
		origin: 'base',
		light: shade('yellow', 900),
		dark: shade('yellow', 100),
		description: 'Highlight text.',
	},
	...buildAvatarDefinitions(),
	{
		role: 'scrollbar',
		origin: 'derived',
		derivation: surfaceDerivation('scrollbar'),
		light: shade('gray', 300),
		dark: shade('gray', 600),
		description: 'Thin scrollbar thumb.',
	},
	{
		role: 'scrollbar-hover',
		origin: 'derived',
		derivation: surfaceDerivation('scrollbar-hover'),
		light: shade('gray', 400),
		dark: shade('gray', 500),
		description: 'Thin scrollbar thumb on hover.',
	},
	{
		role: 'backdrop',
		origin: 'base',
		light: plain('black', 60),
		dark: plain('black', 60),
		description: 'Veil behind modal, drawer and bottom sheet.',
	},
];

export const SURFACE_COLOR_TOKENS: readonly ColorToken[] =
	SURFACE_TOKEN_DEFINITIONS.map((definition): ColorToken => ({
		type: 'color',
		family: 'color',
		kind: 'contract',
		name: colorTokenName(definition.role),
		light: definition.light,
		dark: definition.dark,
		description: definition.description,
		...(definition.origin === 'base'
			? { origin: 'base' }
			: { origin: 'derived', derivation: definition.derivation }),
	}));
