import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { slotAttribute } from '#components/shared/ui_slot';
import { type TabBarButtonDefaults } from '#components/tab_bar/tab_bar_button_defaults';
import { TabBarItemContent } from '#components/tab_bar/tab_bar_item_content';
import {
	TAB_BAR_ITEM_LAYOUT_CLASSES,
	TAB_BAR_ITEM_STYLE_CLASSES,
} from '#components/tab_bar/tab_bar_item_styles';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

const BUTTON_RESET_CLASSES =
	'ms-cursor-pointer ms-border-0 ms-bg-transparent ms-py-0 ms-font-base';

export type TabBarButtonProps = Omit<
	ComponentPropsWithRef<'button'>,
	'children' | 'type'
> & {
	/** UnoCSS icon class, for example `i-mdi-dots-horizontal`. Decorative: the label names the button. */
	icon: string;
	/** The short label, on one line. It ends with an ellipsis when its column is too narrow, so keep it short. */
	children: ReactNode;
	/**
	 * Drawn at the top right of the icon pill and part of the item's accessible
	 * name, for example a `<Badge shape="count">`. A bare number says little:
	 * give the item a contextual `aria-label` that starts with the visible label,
	 * such as "More, 3 to review". Never a coloured dot alone.
	 */
	badge?: ReactNode;
} & TabBarButtonDefaults;

export type { TabBarButtonDefaults } from '#components/tab_bar/tab_bar_button_defaults';

/**
 * An action of a `TabBar` that is not a destination, such as opening a search or
 * a "More" sheet: a list item holding a `button`, drawn like a `TabBarLink`.
 * While the surface it opens is shown, set `aria-expanded="true"`: the item
 * then looks like the current link. Do not pass it as the `trigger` of `Menu`
 * or `Popover`, which wrap their trigger in an element that would sit between
 * the list and its item: open a controlled surface such as `BottomSheet` from
 * `onClick`, and set `aria-haspopup="dialog"` and `aria-expanded` yourself.
 * `ref` and every other prop reach the `<button>`.
 */
export function TabBarButton(tabBarButtonProps: Readonly<TabBarButtonProps>) {
	const {
		icon,
		badge,
		children,
		radius,
		unstyled = false,
		className,
		...rest
	} = useComponentDefaults<typeof tabBarButtonProps>(
		'TabBarButton',
		tabBarButtonProps
	);

	return (
		<li className="ms-flex ms-min-w-0">
			<button
				{...rest}
				type="button"
				className={clsx(
					TAB_BAR_ITEM_LAYOUT_CLASSES,
					!unstyled && [BUTTON_RESET_CLASSES, TAB_BAR_ITEM_STYLE_CLASSES],
					className
				)}
				{...slotAttribute('tab-bar-button')}
			>
				<TabBarItemContent
					icon={icon}
					badge={badge}
					radius={radius}
					unstyled={unstyled}
					pillSlot="tab-bar-button-pill"
					iconSlot="tab-bar-button-icon"
				>
					{children}
				</TabBarItemContent>
			</button>
		</li>
	);
}
