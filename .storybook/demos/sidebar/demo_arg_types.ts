import type { ArgTypes } from '@storybook/react-vite';

import type { SidebarDemoArgs } from '#storybook/demos/sidebar/demo_args';

const RADII = ['none', 'sm', 'md', 'lg', 'xl', 'full'];
const SIZES = ['xs', 'sm', 'md', 'lg'];
const VARIANTS = ['solid', 'subtle', 'outline', 'ghost'];
const COLORS = ['primary', 'danger', 'neutral', 'success', 'info'];

const SIDEBAR = { category: 'Sidebar' };
const PROVIDER = { category: 'SidebarProvider' };
const ENTRIES = { category: 'SidebarLink, SidebarButton, SidebarSection' };
const MENU = { category: 'SidebarMenu' };
const TOGGLE = { category: 'SidebarToggle' };
const CLASSES = { category: 'Sidebar classes' };

const classArgType = (description: string) => ({
	control: false as const,
	description: `${description} See the Custom Classes story.`,
	table: CLASSES,
});

export const SIDEBAR_ARG_TYPES: Partial<ArgTypes<SidebarDemoArgs>> = {
	collapsed: {
		control: 'inline-radio',
		options: ['icons', 'rail', 'hidden'],
		description:
			'What is left once the column is folded (`hidden` when omitted). Changing it folds the column.',
		table: SIDEBAR,
	},
	collapsedTooltips: {
		control: 'boolean',
		description:
			'In `icons` mode, shows the label of an entry in a tooltip on hover and focus (`true` when omitted).',
		table: SIDEBAR,
	},
	side: {
		control: 'inline-radio',
		options: ['left', 'right'],
		table: SIDEBAR,
	},
	isResizable: {
		name: 'resizable (width + onWidthChange)',
		control: 'boolean',
		description:
			'Passing `onWidthChange` shows a handle on the inner edge from 640px up: drag it, use the arrow keys, click to cycle minimum, default and maximum, double-click to reset. `width` is the width your app keeps.',
		table: SIDEBAR,
	},
	minWidth: {
		control: { type: 'number', min: 120, step: 20 },
		description: 'Smallest width of the handle, in px (200 when omitted).',
		table: SIDEBAR,
	},
	maxWidth: {
		control: { type: 'number', min: 200, step: 20 },
		description: 'Largest width of the handle, in px (500 when omitted).',
		table: SIDEBAR,
	},
	radius: {
		control: 'select',
		options: RADII,
		description: 'Corners of the inner edge of the column.',
		table: SIDEBAR,
	},
	as: {
		control: 'inline-radio',
		options: ['nav', 'aside'],
		description: 'Element and landmark of the column.',
		table: SIDEBAR,
	},
	label: {
		control: 'text',
		description: 'Names the landmark and the overlay. Required.',
		table: SIDEBAR,
	},
	unstyled: {
		control: 'boolean',
		description:
			'Strips the look of the column; the entries have their own `unstyled`.',
		table: SIDEBAR,
	},
	overlayBelow: {
		control: 'inline-radio',
		options: ['md', 'lg', 'xl', 'never'],
		description:
			'Below this breakpoint the sidebar opens over the page, with a backdrop and a focus trap (`md` when omitted).',
		table: PROVIDER,
	},
	initiallyOpen: {
		name: 'isOpen (starting value)',
		control: 'boolean',
		description:
			'`isOpen` of the provider: whether the column starts expanded. The toggle changes it from there.',
		table: PROVIDER,
	},
	showCounters: {
		name: 'end (counter)',
		control: 'boolean',
		description:
			'A counter at the end of the row, drawn on the icon once folded.',
		table: ENTRIES,
	},
	showActions: {
		name: 'actions',
		control: 'boolean',
		description: 'Controls beside an entry, shown when expanded only.',
		table: ENTRIES,
	},
	sectionTitle: {
		name: 'SidebarSection title',
		control: 'text',
		description: 'Turns into a separator line once folded.',
		table: ENTRIES,
	},
	sectionUnstyled: {
		name: 'SidebarSection unstyled',
		control: 'boolean',
		table: ENTRIES,
	},
	entryRadius: {
		name: 'radius (entries)',
		control: 'select',
		options: RADII,
		table: ENTRIES,
	},
	entryUnstyled: {
		name: 'unstyled (entries)',
		control: 'boolean',
		table: ENTRIES,
	},
	showFoldButton: {
		name: '"Collapse sidebar" button',
		control: 'boolean',
		description:
			'Optional: an entry of the demo, built on `useSidebar`. The sidebar renders no such button itself, a `SidebarToggle` is enough to fold the column.',
		table: { category: 'Demo' },
	},
	hasAvatar: {
		name: 'avatar instead of icon',
		control: 'boolean',
		table: MENU,
	},
	menuSide: {
		name: 'side',
		control: 'select',
		options: ['top', 'bottom', 'left', 'right'],
		description:
			'Where the menu opens: away from the edge of the sidebar when omitted.',
		table: MENU,
	},
	menuAlign: {
		name: 'align',
		control: 'inline-radio',
		options: ['start', 'center', 'end'],
		table: MENU,
	},
	toggleVariant: {
		name: 'variant',
		control: 'select',
		options: VARIANTS,
		table: TOGGLE,
	},
	toggleColor: {
		name: 'color',
		control: 'select',
		options: COLORS,
		table: TOGGLE,
	},
	toggleSize: {
		name: 'size',
		control: 'inline-radio',
		options: SIZES,
		table: TOGGLE,
	},
	toggleRadius: {
		name: 'radius',
		control: 'select',
		options: RADII,
		table: TOGGLE,
	},
	toggleUnstyled: {
		name: 'unstyled',
		control: 'boolean',
		table: TOGGLE,
	},
	className: classArgType('Class on the column.'),
	headerClassName: classArgType('Class on the header.'),
	contentClassName: classArgType('Class on the scrolling content.'),
	footerClassName: classArgType('Class on the footer.'),
	resizeHandleClassName: classArgType('Class on the resize handle.'),
	overlayClassName: classArgType('Class on the panel over the page.'),
	backdropClassName: classArgType('Class on the backdrop over the page.'),
	closeButtonClassName: classArgType(
		'Class on the close button over the page.'
	),
};
