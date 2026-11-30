import type { ModeValueToken } from '#theme/token_types.ts';

const RAISED_SHADOW =
	'0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)';
const FLOATING_SHADOW =
	'0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)';
const DIALOG_SHADOW = '0 25px 50px -12px rgb(0 0 0 / 0.25)';

type ShadowDefinition = readonly [role: string, value: string, users: string];

/**
 * Whole shadow values, identical in both modes by default: a theme gives each
 * mode its own, and the `ms-shadow-*` rules compose the resolved token with
 * the ring variables.
 */
const SHADOWS: readonly ShadowDefinition[] = [
	['raised', RAISED_SHADOW, 'the thumb of a Switch'],
	['floating', FLOATING_SHADOW, 'menus, popovers, lists, toasts and tooltips'],
	[
		'dialog',
		DIALOG_SHADOW,
		'Modal, BottomSheet, Drawer and the floating SidePanel',
	],
];

export const SHADOW_TOKENS: readonly ModeValueToken[] = SHADOWS.map(
	([role, value, users]): ModeValueToken => ({
		type: 'mode-value',
		family: 'shadow',
		kind: 'contract',
		name: `--ms-shadow-${role}`,
		light: value,
		dark: value,
		description: `Shadow of ${users}.`,
	})
);
