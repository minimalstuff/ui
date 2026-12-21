import { Badge } from '#components/badge/badge';
import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailButton } from '#components/nav_rail/nav_rail_button';
import {
	NAV_RAIL_BUTTON_STATES,
	type NavRailButtonState,
} from '#components/nav_rail/nav_rail_button.states';
import { defineComponentDocs } from '#site/docs_format.ts';

export const navRailButtonDocs = defineComponentDocs<NavRailButtonState>({
	name: 'NavRailButton',
	section: 'Display',
	summary:
		'An action of a `NavRail` that is not a destination, such as opening a search or a "More" sheet. Set `aria-expanded` while the surface it opens is shown: the item then looks like the current link.',
	nativeElement: 'button',
	render: ({ isExpanded = false, count, ...props }) => (
		<NavRail
			unstyled
			aria-label={`Button ${isExpanded ? 'expanded' : 'idle'} ${count ?? 'no count'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
		>
			<NavRailButton
				{...props}
				icon="ms-icon-info"
				aria-expanded={isExpanded}
				badge={
					count === undefined ? undefined : (
						<Badge shape="count" size="xs" color="warning" variant="solid">
							{count}
						</Badge>
					)
				}
			>
				More
			</NavRailButton>
		</NavRail>
	),
	controls: [
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'isExpanded' },
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
	],
	states: NAV_RAIL_BUTTON_STATES,
	contrastPairs: ['ink', 'selected-ink', 'focus'],
	examples: [],
});
