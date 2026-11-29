import { useEffect, useState } from 'react';

/**
 * `false` for the first frames after the panel mounts, then `true`: the panel
 * is first painted off the edge of the viewport so its slide-in has a start
 * position to transition from.
 */
export function useSidePanelEntered(): boolean {
	const [hasEntered, setHasEntered] = useState(false);

	useEffect(() => {
		const frameId = requestAnimationFrame(() => {
			requestAnimationFrame(() => setHasEntered(true));
		});
		return () => cancelAnimationFrame(frameId);
	}, []);

	return hasEntered;
}
