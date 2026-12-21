import clsx from 'clsx';
import { useId, type ReactNode } from 'react';

import { type MenuGroupDefaults } from '#components/menu_group/menu_group_defaults';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export interface MenuGroupProps extends MenuGroupDefaults {
	/** Group title: it names the items for assistive tech. */
	label: ReactNode;
	/** The `MenuItem`s the label covers. */
	children: ReactNode;
}

export type { MenuGroupDefaults } from '#components/menu_group/menu_group_defaults';

/**
 * A named group of `MenuItem`s inside a `Menu` or `ContextMenu`. Where
 * `MenuSeparator` cuts, this one names — and unlike a bare title sitting
 * next to the items, `role="group"` plus `aria-labelledby` actually tells
 * assistive tech which items the name covers.
 *
 * Wrapping items is safe: the enclosing menu collects `[role="menuitem"]`
 * across all its descendants, so keyboard navigation still walks into the
 * group, and close-on-select travels through React context rather than the
 * DOM tree.
 *
 * `className` styles the label — the only part of the group that carries any
 * skin. `wrapperClassName` styles the `role="group"` element around both the
 * label and the items.
 */
export function MenuGroup(menuGroupProps: Readonly<MenuGroupProps>) {
	const {
		label,
		children,
		unstyled = false,
		className,
		wrapperClassName,
	} = useComponentDefaults('MenuGroup', menuGroupProps);
	const labelId = useId();

	return (
		<div
			role="group"
			aria-labelledby={labelId}
			className={wrapperClassName}
			{...slotAttribute('menu-group')}
		>
			<div
				id={labelId}
				role="presentation"
				className={clsx(
					!unstyled &&
						'ms-px-3 ms-pt-2 ms-pb-1 ms-text-xs ms-font-medium ms-text-ink-subtle',
					className
				)}
				{...slotAttribute('menu-group-label')}
			>
				{label}
			</div>
			{children}
		</div>
	);
}
