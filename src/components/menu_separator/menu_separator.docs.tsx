import { MenuItem } from '#components/menu_item/menu_item';
import { UnstyledExample } from '#components/menu_separator/examples/unstyled.example';
import { MenuSeparator } from '#components/menu_separator/menu_separator';
import type { MenuSeparatorDefaults } from '#components/menu_separator/menu_separator';
import { MENU_SEPARATOR_STATES } from '#components/menu_separator/menu_separator.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const ignoreClick = (): void => undefined;

export const menuSeparatorDocs = defineComponentDocs<MenuSeparatorDefaults>({
	name: 'MenuSeparator',
	section: 'Overlays',
	summary:
		'A divider between groups of `MenuItem`s inside a `Menu` or `ContextMenu`. It carries `role="separator"`, so the arrow keys of the menu skip it.',
	render: (props) => (
		<div role="menu" aria-label="Separator" className="w-48">
			<MenuItem onClick={ignoreClick}>Profile</MenuItem>
			<MenuSeparator {...props} />
			<MenuItem onClick={ignoreClick}>Sign out</MenuItem>
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'className' },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: MENU_SEPARATOR_STATES,
	contrastPairs: ['ink'],
	examples: [
		{
			name: 'Unstyled',
			description: 'Your classes draw the divider.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
