import type { ComponentPropsWithRef, ReactNode } from 'react';

import { NavItemButtonElement } from '#components/shared/nav_item_button';
import { type SidebarButtonDefaults } from '#components/sidebar/sidebar_button_defaults';
import { type SidebarEntryGraphic } from '#components/sidebar/sidebar_entry_graphic';
import { SidebarItemRow } from '#components/sidebar/sidebar_item_row';
import { SidebarItemTooltip } from '#components/sidebar/sidebar_item_tooltip';
import { toSidebarAvatar } from '#components/sidebar/to_sidebar_avatar';
import { useSidebarItemVariant } from '#components/sidebar/use_sidebar_item_variant';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type SidebarButtonProps = Omit<
	ComponentPropsWithRef<'button'>,
	'children' | 'type'
> & {
	/** The label. It names the button in every state of the sidebar. */
	children: ReactNode;
	/** A counter at the end of the row, drawn on the icon once the sidebar is collapsed, like `end` on `SidebarLink`. */
	end?: ReactNode;
	/** Controls of the entry, beside the button. Shown when the sidebar is expanded only. */
	actions?: ReactNode;
} & SidebarEntryGraphic &
	SidebarButtonDefaults;

export type { SidebarButtonDefaults } from '#components/sidebar/sidebar_button_defaults';

/**
 * An action of a `Sidebar` that is not a destination. It is highlighted while
 * `aria-pressed="true"` or `aria-expanded="true"`. For a menu use `SidebarMenu`.
 * `ref` and every other prop reach the `<button>`.
 */
export function SidebarButton(
	sidebarButtonProps: Readonly<SidebarButtonProps>
) {
	const { end, actions, avatar, children, radius, unstyled, ...buttonProps } =
		useComponentDefaults<typeof sidebarButtonProps>(
			'SidebarButton',
			sidebarButtonProps
		);
	const variant = useSidebarItemVariant('button', radius);

	return (
		<SidebarItemRow actions={actions} unstyled={unstyled ?? false}>
			<SidebarItemTooltip label={children} unstyled={unstyled ?? false}>
				<NavItemButtonElement
					{...buttonProps}
					variant={variant}
					avatar={toSidebarAvatar(avatar)}
					badge={end}
					radius={radius}
					unstyled={unstyled}
				>
					{children}
				</NavItemButtonElement>
			</SidebarItemTooltip>
		</SidebarItemRow>
	);
}
