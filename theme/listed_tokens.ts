import type { ListedToken, TokenKind } from '#theme/token_types.ts';

type ListedTokenDefinition = {
	readonly name: string;
	readonly kind: TokenKind;
	readonly component: string;
	readonly fallback?: string;
	readonly description: string;
};

const LISTED_TOKEN_DEFINITIONS: readonly ListedTokenDefinition[] = [
	{
		name: '--ms-toast-offset-top',
		kind: 'hook',
		component: 'Toaster',
		fallback: 'calc(var(--ms-spacing) * 4 + env(safe-area-inset-top))',
		description: 'Distance of top toasts from the viewport.',
	},
	{
		name: '--ms-toast-offset-bottom',
		kind: 'hook',
		component: 'Toaster',
		fallback: 'calc(var(--ms-spacing) * 4 + env(safe-area-inset-bottom))',
		description: 'Distance of bottom toasts from the viewport.',
	},
	{
		name: '--ms-sheet-height',
		kind: 'hook',
		component: 'BottomSheet',
		fallback: '85svh',
		description: 'Height of a bottom sheet.',
	},
	{
		name: '--ms-toast-timer-opacity',
		kind: 'hook',
		component: 'Toaster',
		fallback: '.4',
		description: 'Opacity of the timer bar of a toast.',
	},
	{
		name: '--ms-control-min-height',
		kind: 'hook',
		component: 'Button, IconButton, SplitButton, CopyButton and the fields',
		description: 'Minimum height of a control (touch target).',
	},
	{
		name: '--ms-keyboard-inset',
		kind: 'runtime',
		component: 'BottomSheet',
		description: 'Height of the on-screen keyboard, set by the library.',
	},
	{
		name: '--ms-floating-max-height',
		kind: 'runtime',
		component: 'Menu, ContextMenu, Popover',
		description: 'Available height of a floating panel, set by the library.',
	},
	{
		name: '--ms-sheet-drag-height',
		kind: 'runtime',
		component: 'BottomSheet',
		description: 'Height of a bottom sheet while dragged, set by the library.',
	},
	{
		name: '--ms-sheet-drag-offset',
		kind: 'runtime',
		component: 'BottomSheet',
		description: 'Offset of a bottom sheet while dragged, set by the library.',
	},
	{
		name: '--ms-scrollbar-compensation',
		kind: 'runtime',
		component: 'Modal, Drawer, BottomSheet',
		description:
			'Width of the page scrollbar freed while a dialog locks the scroll, set on <html> by the library so fixed, right-anchored elements can offset themselves.',
	},
];

export const LISTED_TOKENS: readonly ListedToken[] =
	LISTED_TOKEN_DEFINITIONS.map((definition): ListedToken => ({
		type: 'listed',
		family: 'component',
		...definition,
	}));
