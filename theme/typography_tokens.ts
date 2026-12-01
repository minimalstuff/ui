import type { ValueToken } from '#theme/token_types.ts';

type TypographyDefinition = readonly [
	name: string,
	value: string,
	description: string,
];

const TYPOGRAPHY_DEFINITIONS: readonly TypographyDefinition[] = [
	[
		'--ms-font-family',
		'inherit',
		'Font family of every component and surface. It inherits the font of the page by default; Kbd keeps its monospace font, which --ms-kbd-font-family sets.',
	],
	[
		'--ms-heading-font-family',
		'var(--ms-font-family)',
		'Font family of the title of Modal, ConfirmModal, Drawer, BottomSheet, SidePanel and Card.',
	],
	[
		'--ms-heading-font-weight',
		'var(--ms-font-weight-medium)',
		'Font weight of the title of Modal, ConfirmModal, Drawer, BottomSheet, SidePanel and Card.',
	],
	[
		'--ms-heading-font-size',
		'var(--ms-font-size-base)',
		'Font size of the title of Modal, ConfirmModal, Drawer, BottomSheet and SidePanel (the Card title follows its titleSize prop).',
	],
	[
		'--ms-heading-line-height',
		'var(--ms-line-height-base)',
		'Line height of the title of Modal, ConfirmModal, Drawer, BottomSheet and SidePanel.',
	],
	[
		'--ms-heading-letter-spacing',
		'var(--ms-letter-spacing-tight)',
		'Letter spacing of the title of Modal, ConfirmModal, Drawer, BottomSheet and SidePanel.',
	],
];

export const TYPOGRAPHY_TOKENS: readonly ValueToken[] =
	TYPOGRAPHY_DEFINITIONS.map(([name, value, description]): ValueToken => ({
		type: 'value',
		family: name.startsWith('--ms-heading-') ? 'heading' : 'font-family',
		kind: 'contract',
		name,
		value,
		description,
	}));
