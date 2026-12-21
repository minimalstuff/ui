import { ControlledExample } from '#components/tabs/examples/controlled.example';
import { CustomHooksExample } from '#components/tabs/examples/custom_hooks.example';
import { KeepMountedExample } from '#components/tabs/examples/keep_mounted.example';
import { RichContentExample } from '#components/tabs/examples/rich_content.example';
import { VerticalScrollExample } from '#components/tabs/examples/vertical_scroll.example';
import { Tabs, type TabItem } from '#components/tabs/tabs';
import { TABS_STATES, type TabsState } from '#components/tabs/tabs.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

type ItemOptions = Pick<TabsState, 'hasDisabledTab' | 'hasIcons' | 'hasBadge'>;

function buildItems({
	hasDisabledTab,
	hasIcons,
	hasBadge,
}: Readonly<ItemOptions>): TabItem[] {
	return [
		{
			title: 'First',
			content: 'First panel',
			icon: hasIcons ? 'ms-icon-info' : undefined,
			badge: hasBadge ? '2 errors' : undefined,
		},
		{
			title: 'Second',
			content: 'Second panel',
			icon: hasIcons ? 'ms-icon-info' : undefined,
			disabled: hasDisabledTab,
		},
		{
			title: 'Third',
			content: 'Third panel',
			icon: hasIcons ? 'ms-icon-info' : undefined,
		},
	];
}

export const tabsDocs = defineComponentDocs<TabsState>({
	name: 'Tabs',
	section: 'Display',
	summary:
		'A tab list and its panels, with one tab stop: the arrow keys move focus and selection between tabs, Home and End jump to the first and the last. Vertical tabs use ArrowUp and ArrowDown instead. Name the set with `aria-label` when a page holds several.',
	nativeElement: 'div',
	render: ({ selectedIndex, hasDisabledTab, hasIcons, hasBadge, ...props }) => (
		<div className="w-96">
			<Tabs
				{...props}
				aria-label="Sections"
				defaultIndex={selectedIndex}
				items={buildItems({ hasDisabledTab, hasIcons, hasBadge })}
			/>
		</div>
	),
	controls: [
		{ kind: 'choice', prop: 'variant', options: ['line', 'segmented'] },
		{
			kind: 'choice',
			prop: 'orientation',
			options: ['horizontal', 'vertical'],
		},
		{ kind: 'choice', prop: 'size', options: ['xs', 'sm', 'md', 'lg'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'fullWidth' },
		{ kind: 'toggle', prop: 'animated' },
		{ kind: 'toggle', prop: 'hasDisabledTab' },
		{ kind: 'toggle', prop: 'hasIcons' },
		{ kind: 'toggle', prop: 'hasBadge' },
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'tabListClassName' },
		{ kind: 'text', prop: 'panelClassName' },
		{ kind: 'text', prop: 'tabClassName' },
	],
	matrix: { rows: 'variant', columns: 'size' },
	states: TABS_STATES,
	contrastPairs: ['ink', 'selected-ink', 'focus'],
	examples: [
		{
			name: 'Controlled',
			description:
				'`value` and `onChange` keep the selected tab in your own state, here mirrored in a query string.',
			component: ControlledExample,
			source: EXAMPLE_SOURCES['./examples/controlled.example.tsx'],
		},
		{
			name: 'Keep mounted',
			description:
				'`keepMounted` hides the inactive panels instead of unmounting them, so typed values survive tab switches.',
			component: KeepMountedExample,
			source: EXAMPLE_SOURCES['./examples/keep_mounted.example.tsx'],
		},
		{
			name: 'Rich content',
			description: 'A panel holds any React content.',
			component: RichContentExample,
			source: EXAMPLE_SOURCES['./examples/rich_content.example.tsx'],
		},
		{
			name: 'Vertical with scrolling',
			description:
				'In a parent with a fixed height, the tab list and the panel scroll independently.',
			component: VerticalScrollExample,
			source: EXAMPLE_SOURCES['./examples/vertical_scroll.example.tsx'],
		},
		{
			name: 'Custom hooks',
			description:
				'The `--ms-tabs-*` custom properties restyle the active and idle colours, the indicator and the minimum height.',
			component: CustomHooksExample,
			source: EXAMPLE_SOURCES['./examples/custom_hooks.example.tsx'],
		},
	],
});
