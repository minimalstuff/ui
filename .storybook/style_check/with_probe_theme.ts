import { commands } from 'vitest/browser';

import { settleAnimations } from '#storybook/style_snapshot/settle_animations.ts';

const PROBE_STYLE_ID = 'ms-style-check-probe';

/** Runs `read` while the probe theme (spec 9.3) is on `:root`, then takes it off. Transitions the change starts are finished before `read` runs. */
export async function withProbeTheme<TValue>(
	read: () => TValue
): Promise<TValue> {
	const probeTheme = await commands.readProbeTheme();
	const style = document.createElement('style');
	style.id = PROBE_STYLE_ID;
	style.textContent = probeTheme.css;
	document.head.append(style);
	try {
		settleAnimations();
		return read();
	} finally {
		style.remove();
		settleAnimations();
	}
}
