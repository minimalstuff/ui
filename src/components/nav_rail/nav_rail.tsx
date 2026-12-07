import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { type NavRailDefaults } from '#components/nav_rail/nav_rail_defaults';
import { NavRailList } from '#components/nav_rail/nav_rail_list';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

const RAIL_LAYOUT_CLASSES =
	'ms-nav-rail-width ms-flex ms-shrink-0 ms-flex-col ms-overflow-x-hidden ms-overflow-y-auto';

const RAIL_STYLE_CLASSES = clsx(
	'ms-scheme ms-font-base ms-border-e ms-pr-1',
	'ms-pt-[max(calc(var(--ms-spacing)_*_3),env(safe-area-inset-top))]',
	'ms-pb-[max(calc(var(--ms-spacing)_*_3),env(safe-area-inset-bottom))]',
	'ms-pl-[max(var(--ms-spacing),env(safe-area-inset-left))]',
	'ms-nav-rail-bg ms-nav-rail-backdrop ms-nav-rail-border'
);

export type NavRailProps = Omit<
	ComponentPropsWithRef<'nav'>,
	'aria-label' | 'children'
> & {
	/** Names the navigation landmark, for example "Main". Required: a page with another `nav` needs them told apart. */
	'aria-label': string;
	/** `NavRailLink`s, `NavRailButton`s and `NavRailMenu`s. */
	children: ReactNode;
	/** Free content above the list, centred, typically a logo linking home. */
	header?: ReactNode;
	/**
	 * A second list pinned to the bottom. Pass `NavRailLink`s and
	 * `NavRailButton`s and `NavRailMenu`s (an account menu); wrap anything else
	 * in an `<li>` of your own.
	 */
	footer?: ReactNode;
} & NavRailDefaults;

export type { NavRailDefaults } from '#components/nav_rail/nav_rail_defaults';

/**
 * A vertical navigation rail for the top-level destinations on a wide screen,
 * the sibling of `TabBar`: a `<nav>` landmark holding a list of links and
 * buttons, drawn with an icon in a pill above a one-line label. It is static:
 * give it its height and position (`sticky top-0 h-svh`) and decide when to
 * show it. Its content scrolls, footer included, when it is taller than the
 * rail, so it clips what is drawn outside its edges: give an unstyled item a
 * focus outline drawn inward, or room around it. Its top, bottom and left
 * padding honours the device safe area. A
 * full-height strip has no corners, so it takes no `radius`.
 */
export function NavRail(navRailProps: Readonly<NavRailProps>) {
	const {
		children,
		header,
		footer,
		unstyled = false,
		className,
		...rest
	} = useComponentDefaults<typeof navRailProps>('NavRail', navRailProps);
	const hasHeader = Boolean(header);
	const hasFooter = Boolean(footer);

	return (
		<nav
			{...rest}
			className={clsx(
				RAIL_LAYOUT_CLASSES,
				!unstyled && RAIL_STYLE_CLASSES,
				className
			)}
			{...slotAttribute('nav-rail')}
		>
			{hasHeader && (
				<div
					className={clsx(
						'ms-flex ms-shrink-0 ms-justify-center',
						!unstyled && 'ms-mb-3'
					)}
					{...slotAttribute('nav-rail-header')}
				>
					{header}
				</div>
			)}
			<NavRailList slot="nav-rail-list" unstyled={unstyled}>
				{children}
			</NavRailList>
			{hasFooter && (
				<NavRailList
					slot="nav-rail-footer"
					unstyled={unstyled}
					className={clsx('ms-mt-auto', !unstyled && 'ms-pt-3')}
				>
					{footer}
				</NavRailList>
			)}
		</nav>
	);
}
