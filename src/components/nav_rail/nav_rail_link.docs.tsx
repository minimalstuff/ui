import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailLink } from '#components/nav_rail/nav_rail_link';
import {
	NAV_RAIL_LINK_STATES,
	type NavRailLinkState,
} from '#components/nav_rail/nav_rail_link.states';
import { defineComponentDocs } from '#site/docs_format.ts';
import { stayOnPage } from '#site/stay_on_page.ts';

export const navRailLinkDocs = defineComponentDocs<NavRailLinkState>({
	name: 'NavRailLink',
	section: 'Display',
	summary:
		'One destination of a `NavRail`: an icon in a pill above a one-line label. Mark the link of the current page with `aria-current="page"`: the label turns bold and coloured and the pill fills.',
	nativeElement: 'a',
	render: ({ isCurrent, ...props }) => (
		<NavRail
			unstyled
			aria-label={`Link ${isCurrent ? 'current' : 'idle'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
		>
			<NavRailLink
				{...props}
				href="#"
				onClick={stayOnPage}
				icon="ms-icon-info"
				aria-current={isCurrent ? 'page' : undefined}
			>
				Home
			</NavRailLink>
		</NavRail>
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
	states: NAV_RAIL_LINK_STATES,
	contrastPairs: ['ink', 'selected-ink', 'focus'],
	examples: [],
});
