import { useState } from 'react';

import { useIsBelowMinWidth } from '#components/sidebar/use_is_below_min_width';

type SidebarColumnOpenParams = Readonly<{
	isOpen: boolean;
	onOpenChange: (isOpen: boolean) => void;
	collapseBelow: number | undefined;
}>;

type SidebarColumnOpen = Readonly<{
	isColumnOpen: boolean;
	toggleColumn: () => void;
}>;

/**
 * Whether the column is expanded on screen. Below `collapseBelow` it collapses
 * by itself and a toggle is a temporary choice, kept until the window crosses
 * the width again: the preference of the app is neither read nor changed.
 */
export function useSidebarColumnOpen({
	isOpen,
	onOpenChange,
	collapseBelow,
}: SidebarColumnOpenParams): SidebarColumnOpen {
	const isNarrowWindow = useIsBelowMinWidth(
		collapseBelow === undefined ? null : `(min-width: ${collapseBelow}px)`
	);
	const [isOpenWhileNarrow, setIsOpenWhileNarrow] = useState(false);

	if (!isNarrowWindow && isOpenWhileNarrow) setIsOpenWhileNarrow(false);

	const toggleColumn = () => {
		if (isNarrowWindow) setIsOpenWhileNarrow((wasOpen) => !wasOpen);
		else onOpenChange(!isOpen);
	};

	return {
		isColumnOpen: isNarrowWindow ? isOpenWhileNarrow : isOpen,
		toggleColumn,
	};
}
