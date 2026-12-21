import { Badge } from '#components/badge/badge';
import { IconButton } from '#components/icon_button/icon_button';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import {
	SIDEBAR_LINK_STATES,
	type SidebarLinkState,
} from '#components/sidebar/sidebar_link.states';
import { defineComponentDocs } from '#site/docs_format.ts';
import { SidebarEntryFrame } from '#testing/states/sidebar_entry_frame.tsx';

export const sidebarLinkDocs = defineComponentDocs<SidebarLinkState>({
	name: 'SidebarLink',
	section: 'Display',
	summary:
		'A destination of a `Sidebar`: an icon and a label, with an optional counter at the end and actions shown on hover. Mark the link of the current page with `aria-current="page"`. In an `icons` or `rail` column the label moves under or into a tooltip.',
	nativeElement: 'a',
	render: ({
		mode = 'expanded',
		isActive = false,
		count,
		hasActions = false,
		hasIcon = true,
		...props
	}) => (
		<SidebarEntryFrame
			mode={mode}
			label={`Link ${mode} ${isActive ? 'current' : 'idle'} ${count ?? 'no count'} ${hasActions ? 'actions' : 'plain'} ${hasIcon ? 'icon' : 'no icon'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
		>
			<SidebarLink
				{...props}
				href="https://example.com/inbox"
				icon={hasIcon ? 'ms-icon-info' : undefined}
				aria-current={isActive ? 'page' : undefined}
				end={
					count === undefined ? undefined : (
						<Badge shape="count" size="xs" variant="solid">
							{count}
						</Badge>
					)
				}
				actions={
					hasActions ? (
						<IconButton
							size="xs"
							icon="ms-icon-info"
							aria-label="Inbox options"
						/>
					) : undefined
				}
			>
				Inbox
			</SidebarLink>
		</SidebarEntryFrame>
	),
	controls: [
		{ kind: 'choice', prop: 'mode', options: ['expanded', 'icons', 'rail'] },
		{ kind: 'toggle', prop: 'isActive' },
		{ kind: 'toggle', prop: 'hasActions' },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
	],
	states: SIDEBAR_LINK_STATES,
	contrastPairs: ['ink', 'selected-ink', 'focus'],
	examples: [],
});
