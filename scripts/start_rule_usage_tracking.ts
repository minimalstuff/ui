import type { BrowserCommand } from 'vitest/node';

import { startStoryRuleUsageTracking } from '#node-scripts/story_rule_usage.ts';

/** Starts the browser's CSS rule usage tracking for the page, once. */
export const startRuleUsageTracking: BrowserCommand<[]> = async (context) => {
	if (context.provider.name !== 'playwright') return;
	await startStoryRuleUsageTracking(context);
};
