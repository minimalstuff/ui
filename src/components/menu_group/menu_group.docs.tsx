import { AfterAnUngroupedItemExample } from '#components/menu_group/examples/after_an_ungrouped_item.example';
import { ThemeChoiceExample } from '#components/menu_group/examples/theme_choice.example';
import { UnstyledExample } from '#components/menu_group/examples/unstyled.example';
import { MenuGroup } from '#components/menu_group/menu_group';
import type { MenuGroupDefaults } from '#components/menu_group/menu_group';
import { MENU_GROUP_STATES } from '#components/menu_group/menu_group.states';
import { MenuItem } from '#components/menu_item/menu_item';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const ignoreClick = (): void => undefined;

/** The props of `MenuGroup` the docs set. */
type MenuGroupDocsProps = MenuGroupDefaults & {
	label?: string;
};

export const menuGroupDocs = defineComponentDocs<MenuGroupDocsProps>({
	name: 'MenuGroup',
	section: 'Overlays',
	summary:
		'A named group of `MenuItem`s inside a `Menu` or `ContextMenu`. Where `MenuSeparator` cuts, this one names: `role="group"` and `aria-labelledby` tell assistive tech which items the name covers.',
	render: ({ label = 'Account', ...props }) => (
		<div role="menu" aria-label="Group" className="w-48">
			<MenuGroup {...props} label={label}>
				<MenuItem onClick={ignoreClick}>Profile</MenuItem>
				<MenuItem onClick={ignoreClick}>Settings</MenuItem>
			</MenuGroup>
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'label', initial: 'Theme' },
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'wrapperClassName' },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: MENU_GROUP_STATES,
	contrastPairs: ['ink'],
	examples: [
		{
			name: 'Theme choice',
			description: 'Selectable items report which one is the current choice.',
			component: ThemeChoiceExample,
			source: EXAMPLE_SOURCES['./examples/theme_choice.example.tsx'],
		},
		{
			name: 'After an ungrouped item',
			description: 'A separator closes the loose items before the group.',
			component: AfterAnUngroupedItemExample,
			source: EXAMPLE_SOURCES['./examples/after_an_ungrouped_item.example.tsx'],
		},
		{
			name: 'Unstyled',
			description: 'Your classes style the label.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
