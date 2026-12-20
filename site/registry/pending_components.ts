import type { DocsSection } from '#site/docs_format.ts';

/**
 * The visual components that have no `*.docs.tsx` yet, listed so the
 * navigation shows them. A name leaves this list when its docs land; the file
 * goes away once it is empty.
 */
export const PENDING_COMPONENTS: Readonly<
	Record<DocsSection, readonly string[]>
> = {
	Actions: [],
	Forms: [
		'CharacterCount',
		'Checkbox',
		'CheckboxOptions',
		'Combobox',
		'Input',
		'MultiCombobox',
		'RadioOptions',
		'SegmentedControl',
		'Select',
		'Switch',
		'Textarea',
	],
	Display: ['NavRail', 'Sidebar', 'TabBar', 'Tabs'],
	Overlays: [
		'BottomSheet',
		'ConfirmModal',
		'ContextMenu',
		'Drawer',
		'Menu',
		'Modal',
		'Popover',
		'SidePanel',
		'Toaster',
		'Tooltip',
	],
};
