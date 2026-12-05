import { useEffect } from 'react';

const IGNORED_EXPANDABLE_WARNING =
	'BottomSheet: `expandable` has no effect with `wideLayout="center"`.';

/** @internal development only: warns once when a sheet asks for both. */
export function useWarnIgnoredExpandable(isIgnored: boolean): void {
	useEffect(() => {
		if (!isIgnored || process.env.NODE_ENV === 'production') return;
		console.warn(IGNORED_EXPANDABLE_WARNING);
	}, [isIgnored]);
}
