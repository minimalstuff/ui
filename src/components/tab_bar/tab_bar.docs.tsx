import { ExpandedButtonExample } from '#components/tab_bar/examples/expanded_button.example';
import { GlassExample } from '#components/tab_bar/examples/glass.example';
import { LinksButtonsAndCountsExample } from '#components/tab_bar/examples/links_buttons_and_counts.example';
import { LongFrenchLabelsExample } from '#components/tab_bar/examples/long_french_labels.example';
import { LongWordsExample } from '#components/tab_bar/examples/long_words.example';
import { ShortLabelsExample } from '#components/tab_bar/examples/short_labels.example';
import { TabBar } from '#components/tab_bar/tab_bar';
import {
	TAB_BAR_STATES,
	type TabBarState,
} from '#components/tab_bar/tab_bar.states';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';
import { defineComponentDocs } from '#site/docs_format.ts';
import { stayOnPage } from '#site/stay_on_page.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const LINKS = [
	{ label: 'Home', icon: 'ms-icon-info' },
	{ label: 'Search', icon: 'ms-icon-success' },
	{ label: 'Profile', icon: 'ms-icon-warning' },
] as const;

export const tabBarDocs = defineComponentDocs<TabBarState>({
	name: 'TabBar',
	section: 'Display',
	summary:
		'A bottom navigation bar for a handful of top-level destinations on a phone: a `nav` landmark holding `TabBarLink`s and `TabBarButton`s in equal columns. It is not a WAI-ARIA tablist; the link of the current page carries `aria-current="page"`.',
	nativeElement: 'nav',
	render: ({ currentIndex, ...props }) => (
		<TabBar
			{...props}
			aria-label={`Navigation ${currentIndex ?? 'none'} ${props.unstyled ? 'unstyled' : 'styled'}`}
		>
			{LINKS.map(({ label, icon }, index) => (
				<TabBarLink
					key={label}
					href="#"
					onClick={stayOnPage}
					icon={icon}
					aria-current={index === currentIndex ? 'page' : undefined}
				>
					{label}
				</TabBarLink>
			))}
		</TabBar>
	),
	controls: [
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
	],
	states: TAB_BAR_STATES,
	contrastPairs: ['ink', 'selected-ink', 'focus'],
	examples: [
		{
			name: 'Five links',
			description:
				'The current link is bold and coloured, and stays so under the pointer.',
			component: ShortLabelsExample,
			source: EXAMPLE_SOURCES['./examples/short_labels.example.tsx'],
		},
		{
			name: 'Links, buttons and counts',
			description:
				'A `TabBarButton` runs an action instead of navigating. A `badge` adds a count, and a contextual `aria-label` names it.',
			component: LinksButtonsAndCountsExample,
			source:
				EXAMPLE_SOURCES['./examples/links_buttons_and_counts.example.tsx'],
		},
		{
			name: 'Expanded button',
			description:
				'While the surface a button opens is shown, `aria-expanded` makes it look like the current link.',
			component: ExpandedButtonExample,
			source: EXAMPLE_SOURCES['./examples/expanded_button.example.tsx'],
		},
		{
			name: 'Glass',
			description:
				'`--ms-tab-bar-bg` and `--ms-tab-bar-backdrop-filter` make the bar translucent.',
			component: GlassExample,
			source: EXAMPLE_SOURCES['./examples/glass.example.tsx'],
		},
		{
			name: 'Long French labels',
			description:
				'On a narrow screen a long label stays on one line and ends with an ellipsis.',
			component: LongFrenchLabelsExample,
			source: EXAMPLE_SOURCES['./examples/long_french_labels.example.tsx'],
		},
		{
			name: 'Long words',
			description: 'Six items with long words stay inside their column.',
			component: LongWordsExample,
			source: EXAMPLE_SOURCES['./examples/long_words.example.tsx'],
		},
	],
});
