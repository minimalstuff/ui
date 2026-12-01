import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { ACTIVE_ITEM_FOCUS_OUTLINE } from '#components/shared/focus_styles';
import { getRadiusClass } from '#components/shared/radius';
import { slotAttribute } from '#components/shared/ui_slot';
import { type TabBarLinkDefaults } from '#components/tab_bar/tab_bar_link_defaults';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

const LINK_LAYOUT_CLASSES =
	'ms-group ms-flex ms-min-w-0 ms-flex-1 ms-flex-col ms-items-center ms-justify-center ms-gap-1 ms-text-center';

const LINK_STYLE_CLASSES = clsx(
	'ms-min-h-14 ms-text-xs ms-text-ink-subtle',
	'[&:not([aria-current=page]):hover]:ms-text-ink',
	'aria-[current=page]:ms-font-semibold aria-[current=page]:ms-text-selected-ink',
	ACTIVE_ITEM_FOCUS_OUTLINE
);

const PILL_LAYOUT_CLASSES =
	'ms-flex ms-max-w-full ms-items-center ms-justify-center';

const PILL_STYLE_CLASSES = clsx(
	'ms-h-7 ms-w-14 ms-transition-colors ms-duration-normal',
	'group-[:not([aria-current=page]):hover]:ms-bg-neutral-soft',
	'group-[[aria-current=page]]:ms-bg-selected-soft'
);

export type TabBarLinkProps = Omit<ComponentPropsWithRef<'a'>, 'children'> & {
	/** UnoCSS icon class, for example `i-mdi-home`. Decorative: the label names the link. */
	icon: string;
	/** The short label. It wraps onto a second line instead of being cut off. */
	children: ReactNode;
} & TabBarLinkDefaults;

export type { TabBarLinkDefaults } from '#components/tab_bar/tab_bar_link_defaults';

/**
 * One destination of a `TabBar`: a list item holding a link, with an icon in a
 * pill above a short label. Mark the link of the current page with
 * `aria-current="page"` (a router link such as TanStack Router's `createLink`
 * sets it for you): the label turns bold and blue and the pill fills, so the
 * state never relies on colour alone. `ref` and every other prop reach the `<a>`.
 */
export function TabBarLink(tabBarLinkProps: Readonly<TabBarLinkProps>) {
	const {
		icon,
		children,
		radius,
		unstyled = false,
		className,
		...rest
	} = useComponentDefaults<typeof tabBarLinkProps>(
		'TabBarLink',
		tabBarLinkProps
	);

	return (
		<li className="ms-flex ms-min-w-0">
			<a
				{...rest}
				className={clsx(
					LINK_LAYOUT_CLASSES,
					!unstyled && LINK_STYLE_CLASSES,
					className
				)}
				{...slotAttribute('tab-bar-link')}
			>
				<span
					className={clsx(
						PILL_LAYOUT_CLASSES,
						!unstyled && [PILL_STYLE_CLASSES, getRadiusClass(radius, 'pill')]
					)}
					{...slotAttribute('tab-bar-link-pill')}
				>
					<span
						className={clsx(icon, 'ms-h-6 ms-w-6')}
						aria-hidden="true"
						{...slotAttribute('tab-bar-link-icon')}
					/>
				</span>
				<span className="ms-min-w-0 ms-[overflow-wrap:anywhere]">
					{children}
				</span>
			</a>
		</li>
	);
}
