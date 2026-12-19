import { useEffect, useEffectEvent, useState } from 'react';

type DelayedAction = {
	isPending: boolean;
	schedule: () => void;
	cancel: () => void;
};

/** Runs `action` `delayMs` after `schedule`, unless `cancel` or an unmount comes first. */
export function useDelayedAction(
	action: () => void,
	delayMs: number
): DelayedAction {
	const [isPending, setIsPending] = useState(false);
	const runAction = useEffectEvent(action);

	useEffect(() => {
		if (!isPending) return;
		const timeout = setTimeout(() => {
			setIsPending(false);
			runAction();
		}, delayMs);
		return () => clearTimeout(timeout);
	}, [isPending, delayMs]);

	return {
		isPending,
		schedule: () => setIsPending(true),
		cancel: () => setIsPending(false),
	};
}
