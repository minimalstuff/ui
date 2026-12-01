import type { BrowserCommand } from 'vitest/node';

import { restartStoryRuleUsageTracking } from '#node-scripts/story_rule_usage.ts';

/** Starts the CSS rule usage tracking of the page over, so the rules matched so far are forgotten. */
export const restartRuleUsageTracking: BrowserCommand<[]> = async (context) => {
	if (context.provider.name !== 'playwright') return;
	await restartStoryRuleUsageTracking(context);
};
