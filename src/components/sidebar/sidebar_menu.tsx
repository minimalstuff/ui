import type { ComponentPropsWithRef, ReactNode } from 'react';

import { MenuBase } from '#components/menu/menu_base';
import { type SidebarEntryGraphic } from '#components/sidebar/sidebar_entry_graphic';
import { SidebarItemRow } from '#components/sidebar/sidebar_item_row';
import { type SidebarMenuDefaults } from '#components/sidebar/sidebar_menu_defaults';
import { SidebarMenuTrigger } from '#components/sidebar/sidebar_menu_trigger';
import { toSidebarAvatar } from '#components/sidebar/to_sidebar_avatar';
import { useSidebarItemVariant } from '#components/sidebar/use_sidebar_item_variant';
import { useSidebarMenuSide } from '#components/sidebar/use_sidebar_menu_side';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type SidebarMenuProps = Omit<
	ComponentPropsWithRef<'button'>,
	'children' | 'type'
> & {
	/** The label of the button, which names it in every state of the sidebar. */
	label: ReactNode;
	/** The menu: `MenuItem`s, optionally wrapped in `MenuGroup`s and split by `MenuSeparator`s. */
	children: ReactNode;
	/** A counter at the end of the row, drawn on the icon once the sidebar is collapsed. */
	end?: ReactNode;
} & SidebarEntryGraphic &
	SidebarMenuDefaults;

export type { SidebarMenuDefaults } from '#components/sidebar/sidebar_menu_defaults';

/**
 * An entry of a `Sidebar` that opens a `Menu`, typically the account in the
 * footer. `ref` and every other prop reach the `<button>`.
 */
export function SidebarMenu(sidebarMenuProps: Readonly<SidebarMenuProps>) {
	const {
		label,
		children,
		end,
		avatar,
		side,
		align = 'end',
		panelClassName,
		radius,
		unstyled,
		...buttonProps
	} = useComponentDefaults<typeof sidebarMenuProps>(
		'SidebarMenu',
		sidebarMenuProps
	);
	const variant = useSidebarItemVariant('menu', radius);
	const defaultSide = useSidebarMenuSide();

	return (
		<SidebarItemRow unstyled={unstyled ?? false}>
			<MenuBase
				slotPrefix="sidebar-menu"
				side={side ?? defaultSide}
				align={align}
				unstyled={unstyled}
				panelClassName={panelClassName}
				className="ms-min-w-0 ms-flex-1"
				trigger={
					<SidebarMenuTrigger
						{...buttonProps}
						variant={variant}
						avatar={toSidebarAvatar(avatar)}
						badge={end}
						radius={radius}
						unstyled={unstyled}
					>
						{label}
					</SidebarMenuTrigger>
				}
			>
				{children}
			</MenuBase>
		</SidebarItemRow>
	);
}
