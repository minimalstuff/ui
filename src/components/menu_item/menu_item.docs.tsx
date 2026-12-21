import { LinksExample } from '#components/menu_item/examples/links.example';
import { SelectedWithShortcutExample } from '#components/menu_item/examples/selected_with_shortcut.example';
import { ShortcutExample } from '#components/menu_item/examples/shortcut.example';
import { UnstyledExample } from '#components/menu_item/examples/unstyled.example';
import { MenuItem } from '#components/menu_item/menu_item';
import { MENU_ITEM_STATES } from '#components/menu_item/menu_item.states';
import type { MenuItemState } from '#components/menu_item/menu_item.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const ignoreClick = (): void => undefined;

/** The props of `MenuItem` the docs set: a button, or a link when `href` is set. */
type MenuItemDocsProps = MenuItemState & { children?: string };

export const menuItemDocs = defineComponentDocs<MenuItemDocsProps>({
	name: 'MenuItem',
	section: 'Overlays',
	summary:
		'A row inside a `Menu` or `ContextMenu`. It renders a `<button>` (pass `onClick`) or a native `<a>` (pass `href`). `selected` turns it into one option of a choice.',
	render: ({ href, target, selected, children = 'Rename', ...props }) => (
		<div role="menu" aria-label="Item" className="w-48">
			{href === undefined ? (
				<MenuItem {...props} selected={selected} onClick={ignoreClick}>
					{children}
				</MenuItem>
			) : (
				<MenuItem {...props} href={href} target={target}>
					{children}
				</MenuItem>
			)}
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'children', initial: 'Move up' },
		{ kind: 'text', prop: 'icon', initial: 'i-mdi-arrow-up' },
		{ kind: 'text', prop: 'trailing' },
		{ kind: 'toggle', prop: 'danger' },
		{ kind: 'toggle', prop: 'disabled' },
		{ kind: 'toggle', prop: 'selected' },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: MENU_ITEM_STATES,
	contrastPairs: ['ink', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Shortcut and value',
			description:
				'`trailing` pins a `Kbd` or the current value of a setting to the end of the row.',
			component: ShortcutExample,
			source: EXAMPLE_SOURCES['./examples/shortcut.example.tsx'],
		},
		{
			name: 'Selected with a shortcut',
			description: 'A selected option keeps its check mark next to `trailing`.',
			component: SelectedWithShortcutExample,
			source: EXAMPLE_SOURCES['./examples/selected_with_shortcut.example.tsx'],
		},
		{
			name: 'Links',
			description:
				'An `href` renders an anchor. A disabled link drops its `href` and leaves the keyboard navigation.',
			component: LinksExample,
			source: EXAMPLE_SOURCES['./examples/links.example.tsx'],
		},
		{
			name: 'Unstyled',
			description: 'The row keeps only the classes you give it.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
