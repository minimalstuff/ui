import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { MenuItem } from '#components/menu_item/menu_item';
import { SidebarMenu } from '#components/sidebar/sidebar_menu';
import {
	SIDEBAR_MENU_STATES,
	type SidebarMenuState,
} from '#components/sidebar/sidebar_menu.states';
import { defineComponentDocs } from '#site/docs_format.ts';
import { SidebarEntryFrame } from '#testing/states/sidebar_entry_frame.tsx';

const ignoreClick = (): void => undefined;

export const sidebarMenuDocs = defineComponentDocs<SidebarMenuState>({
	name: 'SidebarMenu',
	section: 'Display',
	summary:
		'An entry of a `Sidebar` that opens a `Menu`, typically the account in the footer. Its button is drawn like a `SidebarButton`, with an icon or an avatar; the menu opens beside the column.',
	nativeElement: 'button',
	render: ({
		mode = 'expanded',
		isMenuOpen = false,
		hasAvatar = false,
		count,
		...props
	}) => (
		<SidebarEntryFrame
			mode={mode}
			label={`Menu ${mode} ${isMenuOpen ? 'open' : 'idle'} ${hasAvatar ? 'avatar' : 'icon'} ${count ?? 'no count'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
		>
			<SidebarMenu
				{...props}
				label="Account"
				{...(hasAvatar
					? { avatar: <Avatar name="Sonny Dev" decorative size="xs" /> }
					: { icon: 'ms-icon-info' })}
				end={
					count === undefined ? undefined : (
						<Badge shape="count" size="xs" variant="solid">
							{count}
						</Badge>
					)
				}
			>
				<MenuItem onClick={ignoreClick}>Profile</MenuItem>
				<MenuItem onClick={ignoreClick}>Sign out</MenuItem>
			</SidebarMenu>
		</SidebarEntryFrame>
	),
	controls: [
		{ kind: 'choice', prop: 'mode', options: ['expanded', 'icons', 'rail'] },
		{ kind: 'toggle', prop: 'hasAvatar' },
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
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'panelClassName' },
	],
	states: SIDEBAR_MENU_STATES,
	contrastPairs: ['ink', 'selected-ink', 'focus'],
	examples: [],
});
