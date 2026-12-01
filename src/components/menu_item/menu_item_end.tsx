import clsx from 'clsx';
import type { ReactNode } from 'react';

import { slotAttribute } from '#components/shared/ui_slot';

export interface MenuItemEndProps {
	trailing?: ReactNode;
	selected?: boolean;
	unstyled?: boolean;
}

/**
 * Everything pinned to the end of a row. It exists as one element because
 * `ml-auto` is how the pinning happens, and flexbox splits the free space
 * *evenly* between every auto margin on the axis: two of them in the same
 * row leaves each half the gap, scattering the end content instead of
 * grouping it.
 */
export function MenuItemEnd({
	trailing,
	selected,
	unstyled = false,
}: Readonly<MenuItemEndProps>) {
	const isOption = selected !== undefined;
	if (!trailing && !isOption) return null;

	return (
		<span
			className="ms-ml-auto ms-flex ms-flex-shrink-0 ms-items-center ms-gap-2 ms-pl-2"
			{...slotAttribute('menu-item-end')}
		>
			{trailing && (
				// Dimmed, but not below AA: gray-400 sits at 2.5:1 on white.
				<span
					className={clsx(!unstyled && 'ms-text-xs ms-text-ink-subtle')}
					{...slotAttribute('menu-item-trailing')}
				>
					{trailing}
				</span>
			)}
			{isOption && (
				// Rendered either way so picking another option doesn't reflow the
				// row it left behind.
				<span
					className={clsx(
						'ms-icon-check ms-h-4 ms-w-4',
						!unstyled && 'ms-text-selected',
						!selected && 'ms-invisible'
					)}
					aria-hidden="true"
					{...slotAttribute('menu-item-check')}
				/>
			)}
		</span>
	);
}
