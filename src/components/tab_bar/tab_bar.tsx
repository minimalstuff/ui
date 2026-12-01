import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { OVERLAY_BG, SURFACE_BORDER } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { type TabBarDefaults } from '#components/tab_bar/tab_bar_defaults';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

const BAR_CLASSES = clsx(
	'ms-scheme ms-font-base ms-border-t ms-pt-1.5 ms-pb-[env(safe-area-inset-bottom)]',
	'ms-pl-[max(calc(var(--ms-spacing)_*_2),env(safe-area-inset-left))] ms-pr-[max(calc(var(--ms-spacing)_*_2),env(safe-area-inset-right))]',
	OVERLAY_BG,
	SURFACE_BORDER
);

export type TabBarProps = Omit<
	ComponentPropsWithRef<'nav'>,
	'aria-label' | 'children'
> & {
	/** Names the navigation landmark, for example "Main". Required: a page with another `nav` needs them told apart. */
	'aria-label': string;
	/** `TabBarLink`s. */
	children: ReactNode;
} & TabBarDefaults;

export type { TabBarDefaults } from '#components/tab_bar/tab_bar_defaults';

/**
 * A bottom navigation bar for a handful of top-level destinations on a phone.
 * It is site navigation, not a WAI-ARIA `tablist`: a `<nav>` landmark holding a
 * list of links, where the link for the current page carries
 * `aria-current="page"`. The links share the width in equal columns, however
 * many there are. It is static: position it yourself (`fixed inset-x-0
 * bottom-0` or `sticky bottom-0`) and keep page content clear of it. Its
 * left, right and bottom padding honours the device safe area. A full-bleed
 * bar has no corners, so it takes no `radius`.
 */
export function TabBar(tabBarProps: Readonly<TabBarProps>) {
	const {
		children,
		unstyled = false,
		className,
		...rest
	} = useComponentDefaults<typeof tabBarProps>('TabBar', tabBarProps);

	return (
		<nav
			{...rest}
			className={clsx(!unstyled && BAR_CLASSES, className)}
			{...slotAttribute('tab-bar')}
		>
			{/* oxlint-disable-next-line jsx-a11y/no-redundant-roles -- Safari with VoiceOver drops list semantics from a list styled with `list-style: none` unless the role is explicit */}
			<ul role="list" className="ms-grid ms-grid-flow-col ms-auto-cols-fr">
				{children}
			</ul>
		</nav>
	);
}
