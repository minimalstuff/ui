import { type MouseEvent } from 'react';

import { Avatar } from '#components/avatar/avatar';
import { MenuItem } from '#components/menu_item/menu_item';
import type { SidebarDemoEntryArgs } from '#components/sidebar/examples/demo_args.example';
import { SidebarButton } from '#components/sidebar/sidebar_button';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarMenu } from '#components/sidebar/sidebar_menu';
import { useSidebar } from '#components/sidebar/use_sidebar';

const ignoreClick = (): void => undefined;

function stayOnPage(event: MouseEvent): void {
	event.preventDefault();
}

/** An action of the app's own, built on `useSidebar`. */
function FoldButton({
	entryRadius,
	entryUnstyled,
}: Readonly<Pick<SidebarDemoEntryArgs, 'entryRadius' | 'entryUnstyled'>>) {
	const { toggle } = useSidebar();

	return (
		<SidebarButton
			radius={entryRadius}
			unstyled={entryUnstyled}
			icon="i-tabler-layout-sidebar"
			onClick={toggle}
		>
			Collapse sidebar
		</SidebarButton>
	);
}

function AccountMenu({
	entryRadius,
	entryUnstyled,
	hasAvatar,
	menuSide,
	menuAlign,
}: Readonly<SidebarDemoEntryArgs>) {
	const graphic = hasAvatar
		? {
				avatar: (
					<Avatar name="Sonny Dev" color="neutral" decorative size="xs" />
				),
			}
		: { icon: 'i-mdi-account-circle' };

	return (
		<SidebarMenu
			{...graphic}
			label="Sonny"
			radius={entryRadius}
			unstyled={entryUnstyled}
			side={menuSide}
			align={menuAlign}
		>
			<MenuItem onClick={ignoreClick}>Profile</MenuItem>
			<MenuItem onClick={ignoreClick}>Sign out</MenuItem>
		</SidebarMenu>
	);
}

export function DemoFooter(entryArgs: Readonly<SidebarDemoEntryArgs>) {
	return (
		<>
			<SidebarLink
				radius={entryArgs.entryRadius}
				unstyled={entryArgs.entryUnstyled}
				href="#settings"
				icon="i-mdi-cog"
				onClick={stayOnPage}
			>
				Settings
			</SidebarLink>
			{entryArgs.showFoldButton && <FoldButton {...entryArgs} />}
			<AccountMenu {...entryArgs} />
		</>
	);
}
