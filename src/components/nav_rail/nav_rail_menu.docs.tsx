import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { MenuItem } from '#components/menu_item/menu_item';
import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailMenu } from '#components/nav_rail/nav_rail_menu';
import {
	NAV_RAIL_MENU_STATES,
	type NavRailMenuState,
} from '#components/nav_rail/nav_rail_menu.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const ignoreClick = (): void => undefined;

export const navRailMenuDocs = defineComponentDocs<NavRailMenuState>({
	name: 'NavRailMenu',
	section: 'Display',
	summary:
		'An account or "More" menu in a `NavRail`: a `Menu` whose trigger is drawn like a `NavRailButton`, with the rail\'s width, height and focus ring. The item looks like the current link while the menu is open.',
	nativeElement: 'button',
	render: ({ isMenuOpen = false, hasAvatar = false, count, ...props }) => (
		<NavRail
			aria-label={`Menu ${isMenuOpen ? 'open' : 'idle'} ${hasAvatar ? 'avatar' : 'icon'} ${count ?? 'no count'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
		>
			<NavRailMenu
				{...props}
				label="Account"
				{...(hasAvatar
					? { avatar: <Avatar name="Sonny Dev" decorative size="xs" /> }
					: { icon: 'ms-icon-info' })}
				badge={
					count === undefined ? undefined : (
						<Badge shape="count" size="xs" color="warning" variant="solid">
							{count}
						</Badge>
					)
				}
			>
				<MenuItem onClick={ignoreClick}>Profile</MenuItem>
				<MenuItem onClick={ignoreClick}>Sign out</MenuItem>
			</NavRailMenu>
		</NavRail>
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
		{ kind: 'toggle', prop: 'hasAvatar' },
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'panelClassName' },
	],
	states: NAV_RAIL_MENU_STATES,
	contrastPairs: ['ink', 'selected-ink', 'focus'],
	examples: [],
});
