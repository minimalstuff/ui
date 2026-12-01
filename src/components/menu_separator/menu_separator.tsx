import clsx from 'clsx';

import { type MenuSeparatorDefaults } from '#components/menu_separator/menu_separator_defaults';
import { FLOATING_BORDER } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export interface MenuSeparatorProps extends MenuSeparatorDefaults {}

export type { MenuSeparatorDefaults } from '#components/menu_separator/menu_separator_defaults';

/**
 * A divider between groups of `MenuItem`s inside a `Menu` or `ContextMenu`.
 * Carries `role="separator"` (never `menuitem`), so the surrounding menu's
 * arrow key navigation skips it: only focusable items take part.
 */
export function MenuSeparator(
	menuSeparatorProps: Readonly<MenuSeparatorProps>
) {
	const { unstyled = false, className } = useComponentDefaults(
		'MenuSeparator',
		menuSeparatorProps
	);

	return (
		<hr
			aria-orientation="horizontal"
			className={clsx(
				'ms-w-full',
				!unstyled && ['ms-my-1 ms-border-t', FLOATING_BORDER],
				className
			)}
			{...slotAttribute('menu-separator')}
		/>
	);
}
