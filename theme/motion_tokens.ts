import type { TokenFamily, ValueToken } from '#theme/token_types.ts';

type MotionDefinition = readonly [
	family: TokenFamily,
	name: string,
	value: string,
	description: string,
];

const MOTION_DEFINITIONS: readonly MotionDefinition[] = [
	[
		'duration',
		'--ms-duration-instant',
		'75ms',
		'Duration of the press feedback of a button.',
	],
	[
		'duration',
		'--ms-duration-fast',
		'150ms',
		'Duration of menus, popovers, tooltips, toasts, option rows and of a bare transition utility.',
	],
	[
		'duration',
		'--ms-duration-normal',
		'200ms',
		'Duration of dialogs, drawers, sheets, fields, tabs and buttons. A dialog waits for the end of its own exit transition, so a longer value never cuts the exit short.',
	],
	[
		'duration',
		'--ms-duration-slow',
		'250ms',
		'Duration of the enter animation of a tab panel.',
	],
	[
		'enter',
		'--ms-enter-scale',
		'.95',
		'Scale a modal, a menu, a popover or a menu-like surface starts from when it opens.',
	],
	[
		'enter',
		'--ms-enter-offset',
		'.25rem',
		'Distance a modal, a tooltip or a tab panel travels while it enters.',
	],
];

export const MOTION_TOKENS: readonly ValueToken[] = MOTION_DEFINITIONS.map(
	([family, name, value, description]): ValueToken => ({
		type: 'value',
		family,
		kind: 'contract',
		name,
		value,
		description,
	})
);
