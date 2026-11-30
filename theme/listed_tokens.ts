import type { ListedToken, TokenKind } from '#theme/token_types.ts';

const LISTED_TOKEN_DEFINITIONS: readonly (readonly [
	name: string,
	kind: TokenKind,
	description: string,
])[] = [
	[
		'--ms-toast-offset-top',
		'hook',
		'Distance of top toasts from the viewport.',
	],
	[
		'--ms-toast-offset-bottom',
		'hook',
		'Distance of bottom toasts from the viewport.',
	],
	['--ms-sheet-height', 'hook', 'Height of a bottom sheet.'],
	[
		'--ms-toast-timer-opacity',
		'hook',
		'Opacity of the timer bar of a toast (.4 when unset).',
	],
	[
		'--ms-control-min-height',
		'hook',
		'Minimum height of a control (touch target).',
	],
	[
		'--ms-keyboard-inset',
		'runtime',
		'Height of the on-screen keyboard, set by the library.',
	],
	[
		'--ms-floating-max-height',
		'runtime',
		'Available height of a floating panel, set by the library.',
	],
	[
		'--ms-sheet-drag-height',
		'runtime',
		'Height of a bottom sheet while dragged, set by the library.',
	],
	[
		'--ms-sheet-drag-offset',
		'runtime',
		'Offset of a bottom sheet while dragged, set by the library.',
	],
];

export const LISTED_TOKENS: readonly ListedToken[] =
	LISTED_TOKEN_DEFINITIONS.map(([name, kind, description]): ListedToken => ({
		type: 'listed',
		family: 'component',
		name,
		kind,
		description,
	}));
