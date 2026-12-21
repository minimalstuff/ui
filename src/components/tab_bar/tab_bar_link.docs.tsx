import { TabBar } from '#components/tab_bar/tab_bar';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';
import {
	TAB_BAR_LINK_STATES,
	type TabBarLinkState,
} from '#components/tab_bar/tab_bar_link.states';
import { defineComponentDocs } from '#site/docs_format.ts';
import { stayOnPage } from '#site/stay_on_page.ts';

export const tabBarLinkDocs = defineComponentDocs<TabBarLinkState>({
	name: 'TabBarLink',
	section: 'Display',
	summary:
		'One destination of a `TabBar`: an icon in a pill above a one-line label. Mark the link of the current page with `aria-current="page"`: the label turns bold and coloured and the pill fills.',
	nativeElement: 'a',
	render: ({ isCurrent, ...props }) => (
		<TabBar
			unstyled
			aria-label={`Link ${isCurrent ? 'current' : 'idle'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
		>
			<TabBarLink
				{...props}
				href="#"
				onClick={stayOnPage}
				icon="ms-icon-info"
				aria-current={isCurrent ? 'page' : undefined}
			>
				Home
			</TabBarLink>
		</TabBar>
	),
	controls: [
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'isCurrent' },
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
	],
	states: TAB_BAR_LINK_STATES,
	contrastPairs: ['ink', 'selected-ink', 'focus'],
	examples: [],
});
