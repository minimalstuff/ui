import { type MouseEvent, useState } from 'react';
import { fn } from 'storybook/test';

import { Badge } from '#components/badge/badge';
import { IconButton } from '#components/icon_button/icon_button';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { SidebarButton } from '#components/sidebar/sidebar_button';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarSection } from '#components/sidebar/sidebar_section';
import { useSidebar } from '#components/sidebar/use_sidebar';
import type { SidebarDemoEntryArgs } from '#storybook/demos/sidebar/demo_args';

const PROJECT_COUNT = 12;

/** As a client-side router does: a real navigation would leave the story. */
function stayOnPage(event: MouseEvent): void {
	event.preventDefault();
}

/** Grey next to the label, and the primary color once it moves onto the icon. */
function ProjectCount() {
	const { isCollapsed } = useSidebar();

	return (
		<Badge
			shape="count"
			size="xs"
			variant="solid"
			color={isCollapsed ? 'primary' : 'neutral'}
		>
			{PROJECT_COUNT}
		</Badge>
	);
}

const ProjectActions = () => (
	<Menu
		trigger={
			<IconButton
				size="xs"
				variant="ghost"
				color="neutral"
				icon="i-mdi-dots-horizontal"
				aria-label="Projects options"
			/>
		}
	>
		<MenuItem onClick={fn()}>New project</MenuItem>
		<MenuItem onClick={fn()}>Archive all</MenuItem>
	</Menu>
);

export function DemoEntries({
	showCounters,
	showActions,
	sectionTitle,
	sectionUnstyled,
	entryRadius,
	entryUnstyled,
}: Readonly<SidebarDemoEntryArgs>) {
	const [isFocusModeOn, setIsFocusModeOn] = useState(false);
	const look = { radius: entryRadius, unstyled: entryUnstyled };
	const projectsName = showCounters
		? `Projects, ${PROJECT_COUNT} open`
		: undefined;
	const toggleFocusMode = () => setIsFocusModeOn((wasOn) => !wasOn);

	return (
		<>
			<SidebarButton {...look} icon="i-mdi-magnify" onClick={fn()}>
				Search
			</SidebarButton>
			<SidebarLink
				{...look}
				href="#dashboard"
				icon="i-mdi-view-dashboard"
				aria-current="page"
				onClick={stayOnPage}
			>
				Dashboard
			</SidebarLink>
			<SidebarLink
				{...look}
				href="#projects"
				icon="i-mdi-folder"
				aria-label={projectsName}
				onClick={stayOnPage}
				end={showCounters && <ProjectCount />}
				actions={showActions && <ProjectActions />}
			>
				Projects
			</SidebarLink>
			<SidebarLink
				{...look}
				href="#team"
				icon="i-mdi-account-group"
				onClick={stayOnPage}
			>
				Team
			</SidebarLink>
			<SidebarSection title={sectionTitle} unstyled={sectionUnstyled}>
				<SidebarLink
					{...look}
					href="#tunnels"
					icon="i-mdi-lan-connect"
					onClick={stayOnPage}
				>
					Active tunnels
				</SidebarLink>
				<SidebarButton
					{...look}
					icon="i-mdi-bell-off-outline"
					aria-pressed={isFocusModeOn}
					onClick={toggleFocusMode}
				>
					Focus mode
				</SidebarButton>
			</SidebarSection>
		</>
	);
}
