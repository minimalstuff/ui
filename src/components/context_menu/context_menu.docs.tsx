import { ContextMenu } from '#components/context_menu/context_menu';
import type { ContextMenuDefaults } from '#components/context_menu/context_menu';
import { CONTEXT_MENU_STATES } from '#components/context_menu/context_menu.states';
import { InModalExample } from '#components/context_menu/examples/in_modal.example';
import { KeyboardExample } from '#components/context_menu/examples/keyboard.example';
import { UnstyledExample } from '#components/context_menu/examples/unstyled.example';
import { MenuGroup } from '#components/menu_group/menu_group';
import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const AREA_SIZE_CLASS_NAME = 'h-40 w-56 border border-dashed p-2 text-sm';

const ignoreClick = (): void => undefined;

export const contextMenuDocs = defineComponentDocs<ContextMenuDefaults>({
	name: 'ContextMenu',
	section: 'Overlays',
	summary:
		'Wraps an area and opens its `items` at the cursor on right-click. Keyboard users reach it with Shift+F10 or the Menu key, once the area or something inside it can hold focus.',
	nativeElement: 'div',
	render: ({ className, ...props }) => (
		<ContextMenu
			{...props}
			className={[AREA_SIZE_CLASS_NAME, className].filter(Boolean).join(' ')}
			aria-label="Area actions"
			items={
				<>
					<MenuGroup label="Edit">
						<MenuItem
							icon="i-mdi-pencil"
							trailing="Ctrl E"
							onClick={ignoreClick}
						>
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
				</>
			}
		>
			<button type="button">Right-click this area</button>
		</ContextMenu>
	),
	controls: [
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'panelClassName' },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: CONTEXT_MENU_STATES,
	contrastPairs: ['ink', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Keyboard',
			description:
				'Focus the area and press Shift+F10: the menu opens on its first item.',
			component: KeyboardExample,
			source: EXAMPLE_SOURCES['./examples/keyboard.example.tsx'],
		},
		{
			name: 'In a modal',
			description:
				'Tab closes the menu and keeps focus inside the dialog, and the menu stays fully reachable.',
			component: InModalExample,
			source: EXAMPLE_SOURCES['./examples/in_modal.example.tsx'],
		},
		{
			name: 'Unstyled',
			description: '`panelClassName` and the classes of the items style it.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
