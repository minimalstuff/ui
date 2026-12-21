import { Badge } from '#components/badge/badge';
import { IconButton } from '#components/icon_button/icon_button';
import { SidebarButton } from '#components/sidebar/sidebar_button';
import {
	SIDEBAR_BUTTON_STATES,
	type SidebarButtonState,
} from '#components/sidebar/sidebar_button.states';
import { defineComponentDocs } from '#site/docs_format.ts';
import { SidebarEntryFrame } from '#testing/states/sidebar_entry_frame.tsx';

export const sidebarButtonDocs = defineComponentDocs<SidebarButtonState>({
	name: 'SidebarButton',
	section: 'Display',
	summary:
		'An action of a `Sidebar`, drawn like a `SidebarLink`: an icon and a label, with an optional counter and actions. Use `aria-pressed` for a toggle.',
	nativeElement: 'button',
	render: ({
		mode = 'expanded',
		isActive = false,
		count,
		hasActions = false,
		...props
	}) => (
		<SidebarEntryFrame
			mode={mode}
			label={`Button ${mode} ${isActive ? 'pressed' : 'idle'} ${count ?? 'no count'} ${hasActions ? 'actions' : 'plain'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
		>
			<SidebarButton
				{...props}
				icon="ms-icon-info"
				aria-pressed={isActive}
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
							aria-label="Search options"
						/>
					) : undefined
				}
			>
				Search
			</SidebarButton>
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
	states: SIDEBAR_BUTTON_STATES,
	contrastPairs: ['ink', 'selected-ink', 'focus'],
	examples: [],
});
