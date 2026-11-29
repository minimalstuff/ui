import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { ACTIVE_ITEM_FOCUS_OUTLINE } from '#components/shared/focus_styles';
import { RADIUS_CLASSES, type Radius } from '#components/shared/radius';

const LINK_LAYOUT_CLASSES =
	'group flex min-w-0 flex-1 flex-col items-center justify-center gap-1 text-center';

const LINK_STYLE_CLASSES = clsx(
	'min-h-14 text-xs text-gray-600 dark:text-gray-400',
	'[&:not([aria-current=page]):hover]:text-gray-900 dark:[&:not([aria-current=page]):hover]:text-gray-100',
	'aria-[current=page]:font-semibold aria-[current=page]:text-blue-700 dark:aria-[current=page]:text-blue-300',
	ACTIVE_ITEM_FOCUS_OUTLINE
);

const PILL_LAYOUT_CLASSES = 'flex max-w-full items-center justify-center';

const PILL_STYLE_CLASSES = clsx(
	'h-7 w-14 transition-colors duration-200',
	'group-[:not([aria-current=page]):hover]:bg-gray-100 dark:group-[:not([aria-current=page]):hover]:bg-gray-800',
	'group-aria-[current=page]:bg-blue-100 dark:group-aria-[current=page]:bg-blue-500/20'
);

export type TabBarLinkProps = Omit<ComponentPropsWithRef<'a'>, 'children'> & {
	/** UnoCSS icon class, for example `i-mdi-home`. Decorative: the label names the link. */
	icon: string;
	/** The short label. It wraps onto a second line instead of being cut off. */
	children: ReactNode;
	/** Corners of the pill behind the icon. */
	radius?: Radius;
	/** Strips colours, pill and typography, keeping the column layout and the icon size. */
	unstyled?: boolean;
};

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
		radius = 'full',
		unstyled = false,
		className,
		...rest
	} = tabBarLinkProps;

	return (
		<li className="flex min-w-0">
			<a
				{...rest}
				className={clsx(
					LINK_LAYOUT_CLASSES,
					!unstyled && LINK_STYLE_CLASSES,
					className
				)}
			>
				<span
					className={clsx(
						PILL_LAYOUT_CLASSES,
						!unstyled && [PILL_STYLE_CLASSES, RADIUS_CLASSES[radius]]
					)}
				>
					<span className={clsx(icon, 'h-6 w-6')} aria-hidden="true" />
				</span>
				<span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
			</a>
		</li>
	);
}
