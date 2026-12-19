import type { ValueToken } from '#theme/token_types.ts';

const FULL_RADIUS = 'calc(infinity * 1px)';

/**
 * Each family is the default radius of a group of components: it points at a
 * step of the radius scale or at a constant, and a component reads it when
 * its `radius` prop is absent.
 */
const RADIUS_FAMILIES: readonly (readonly [
	family: string,
	value: string,
	users: string,
])[] = [
	[
		'control',
		'var(--ms-radius-md)',
		'Button, IconButton, SplitButton, CopyButton, Input, Textarea, Select, Combobox, MultiCombobox and the entries of Sidebar',
	],
	[
		'selector',
		'var(--ms-radius-sm)',
		'the Checkbox box, the checkboxes of options and of MultiCombobox, and Kbd',
	],
	[
		'item',
		'var(--ms-radius-none)',
		'a menu item and a listbox option (a `MenuItem` also takes a `radius` prop)',
	],
	[
		'floating',
		'var(--ms-radius-md)',
		'Menu, ContextMenu, Popover, the Combobox and MultiCombobox lists and Tooltip',
	],
	[
		'panel',
		'var(--ms-radius-lg)',
		'Card, Alert, Notice, toasts and the option cards of RadioOptions and CheckboxOptions',
	],
	['dialog', 'var(--ms-radius-xl)', 'Modal, ConfirmModal and BottomSheet'],
	['tag', 'var(--ms-radius-md)', 'Badge and Tabs'],
	['mark', 'var(--ms-radius-sm)', 'Highlight'],
	[
		'pill',
		FULL_RADIUS,
		'Avatar, the items of TabBar and NavRail, the chips of MultiCombobox, the radio dot and the Switch track and thumb',
	],
	['edge', 'var(--ms-radius-none)', 'Drawer, SidePanel and Sidebar'],
];

export const RADIUS_FAMILY_TOKENS: readonly ValueToken[] = RADIUS_FAMILIES.map(
	([family, value, users]): ValueToken => ({
		type: 'value',
		family: 'radius',
		kind: 'contract',
		name: `--ms-radius-${family}`,
		genericName: `--radius-${family}`,
		value,
		description: `Default radius of ${users}, when the component has no radius prop set.`,
	})
);
