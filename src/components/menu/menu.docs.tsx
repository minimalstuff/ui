import { IconButton } from '#components/icon_button/icon_button';
import { InDrawerExample } from '#components/menu/examples/in_drawer.example';
import { InModalExample } from '#components/menu/examples/in_modal.example';
import { TallContentExample } from '#components/menu/examples/tall_content.example';
import { UnstyledExample } from '#components/menu/examples/unstyled.example';
import { Menu } from '#components/menu/menu';
import type { MenuDefaults } from '#components/menu/menu';
import { MENU_STATES } from '#components/menu/menu.states';
import { MenuGroup } from '#components/menu_group/menu_group';
import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const PANEL_SLOT_SIZE_CLASS_NAME = 'min-h-56 min-w-56';

const ignoreClick = (): void => undefined;

/** The props of `Menu` the docs set. */
type MenuDocsProps = MenuDefaults & {
	disabled?: boolean;
};

export const menuDocs = defineComponentDocs<MenuDocsProps>({
	name: 'Menu',
	section: 'Overlays',
	summary:
		'A dropdown anchored to a `trigger`: click to open, click again, click outside or Escape to close, ArrowDown or ArrowUp on the closed trigger to open on the first or the last item. Its children are `MenuItem`s, optionally in `MenuGroup`s and split by `MenuSeparator`s.',
	nativeElement: 'span',
	render: (props) => (
		<div className={PANEL_SLOT_SIZE_CLASS_NAME}>
			<Menu
				{...props}
				trigger={<IconButton icon="i-mdi-dots-vertical" aria-label="Options" />}
			>
				<MenuGroup label="Edit">
					<MenuItem icon="i-mdi-pencil" trailing="Ctrl E" onClick={ignoreClick}>
						Rename
					</MenuItem>
					<MenuItem selected onClick={ignoreClick}>
						Pinned
					</MenuItem>
					<MenuItem disabled onClick={ignoreClick}>
						Archive
					</MenuItem>
				</MenuGroup>
				<MenuSeparator />
				<MenuItem href="https://example.com/docs">Documentation</MenuItem>
				<MenuItem danger icon="i-mdi-delete" onClick={ignoreClick}>
					Delete
				</MenuItem>
			</Menu>
		</div>
	),
	controls: [
		{
			kind: 'choice',
			prop: 'side',
			options: ['top', 'bottom', 'left', 'right'],
		},
		{ kind: 'choice', prop: 'align', options: ['start', 'center', 'end'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'panelClassName' },
		{ kind: 'toggle', prop: 'disabled' },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: MENU_STATES,
	contrastPairs: ['ink', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'In a modal',
			description:
				'Tab closes the menu and keeps focus inside the dialog, and the menu stays fully reachable.',
			component: InModalExample,
			source: EXAMPLE_SOURCES['./examples/in_modal.example.tsx'],
		},
		{
			name: 'In a drawer',
			description:
				'The drawer creates no containing block, so the panel is not clipped.',
			component: InDrawerExample,
			source: EXAMPLE_SOURCES['./examples/in_drawer.example.tsx'],
		},
		{
			name: 'Tall content',
			description:
				'A menu taller than the viewport scrolls and keeps its focused item in view.',
			component: TallContentExample,
			source: EXAMPLE_SOURCES['./examples/tall_content.example.tsx'],
		},
		{
			name: 'Unstyled',
			description: '`panelClassName` and the classes of the items style it.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
