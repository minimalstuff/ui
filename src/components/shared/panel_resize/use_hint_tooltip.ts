import { type ComponentType, useEffect, useState } from 'react';

import type { TooltipProps } from '#components/tooltip/tooltip_base';

let loadedTooltip: ComponentType<TooltipProps> | null = null;

/**
 * The tooltip and its positioning library are loaded only once a handle shows,
 * so a panel that is not resizable does not pay for them. A chunk that fails
 * to load costs the hint, never the panel.
 *
 * Wrapping the handle in the tooltip replaces its node, so it waits until the
 * handle is neither focused nor pressed. `null` until then.
 */
export function useHintTooltip(
	wrapper: HTMLElement | null
): ComponentType<TooltipProps> | null {
	const [tooltip, setTooltip] = useState(() => loadedTooltip);

	useEffect(() => {
		if (tooltip || !wrapper) return;
		const controller = new AbortController();
		const adoptWhenIdle = () => {
			if (controller.signal.aborted) return;
			if (wrapper.matches(':focus-within, :active')) return;
			setTooltip(() => loadedTooltip);
		};
		const options = { signal: controller.signal };
		// Deferred: during `focusout` the handle still matches `:focus-within`.
		const retry = () => setTimeout(adoptWhenIdle);
		wrapper.addEventListener('focusout', retry, options);
		wrapper.addEventListener('pointerup', retry, options);
		import('#components/tooltip/tooltip_base').then(
			({ TooltipBase }) => {
				loadedTooltip = TooltipBase;
				adoptWhenIdle();
			},
			() => {}
		);
		return () => controller.abort();
	}, [tooltip, wrapper]);

	return tooltip;
}
