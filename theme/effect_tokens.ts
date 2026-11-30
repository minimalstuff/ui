import type { TokenFamily, ValueToken } from '#theme/token_types.ts';

type EffectDefinition = readonly [
	family: TokenFamily,
	name: string,
	value: string,
	description: string,
];

const EFFECT_DEFINITIONS: readonly EffectDefinition[] = [
	[
		'effect',
		'--ms-backdrop-filter',
		'blur(12px)',
		'Backdrop filter of the veil behind Modal, Drawer and BottomSheet. A whole value: `none` removes the blur.',
	],
	[
		'effect',
		'--ms-floating-backdrop-filter',
		'blur(8px)',
		'Backdrop filter of menus and popovers. A whole value: `none` removes the blur.',
	],
	[
		'effect',
		'--ms-disabled-opacity',
		'.5',
		'Opacity of a disabled control, tab, option or menu item, and of the toast timer bar.',
	],
	[
		'effect',
		'--ms-divider-opacity',
		'40%',
		'Share of the text colour kept by the divider between the two halves of a SplitButton.',
	],
	[
		'press',
		'--ms-press-scale',
		'.95',
		'Scale of a button while it is pressed.',
	],
];

export const EFFECT_TOKENS: readonly ValueToken[] = EFFECT_DEFINITIONS.map(
	([family, name, value, description]): ValueToken => ({
		type: 'value',
		family,
		kind: 'contract',
		name,
		value,
		description,
	})
);
