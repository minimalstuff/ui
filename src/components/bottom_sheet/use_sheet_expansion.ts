import { useEffect, useEffectEvent, useRef, useState } from 'react';

interface UseSheetExpansionInput {
	isEnded: boolean;
	onExpandedChange?: (isExpanded: boolean) => void;
}

interface SheetExpansion {
	isExpanded: boolean;
	toggle: () => void;
	expand: () => void;
	collapse: () => void;
}

/**
 * @internal the full-screen state of a `BottomSheet`. It is internal and goes
 * back to collapsed, telling `onExpandedChange`, when the sheet closes, so
 * every open starts collapsed.
 */
export function useSheetExpansion({
	isEnded,
	onExpandedChange,
}: Readonly<UseSheetExpansionInput>): SheetExpansion {
	const [isExpanded, setIsExpanded] = useState(false);
	const wasExpandedRef = useRef(false);
	const notifyChange = useEffectEvent((nextIsExpanded: boolean) =>
		onExpandedChange?.(nextIsExpanded)
	);

	if (isEnded && isExpanded) setIsExpanded(false);

	useEffect(() => {
		if (wasExpandedRef.current && !isExpanded && isEnded) notifyChange(false);
		wasExpandedRef.current = isExpanded;
	}, [isExpanded, isEnded]);

	const changeExpanded = (nextIsExpanded: boolean) => {
		setIsExpanded(nextIsExpanded);
		onExpandedChange?.(nextIsExpanded);
	};

	const toggle = () => changeExpanded(!isExpanded);
	const expand = () => changeExpanded(true);
	const collapse = () => changeExpanded(false);

	return { isExpanded, toggle, expand, collapse };
}
