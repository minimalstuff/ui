import type { BrowserCommand } from 'vitest/node';

import { takeStoryLibraryRuleUsage } from '#node-scripts/story_rule_usage.ts';

/** The rules of the library's stylesheet that matched an element since the previous call. */
export const takeRuleUsage: BrowserCommand<[]> = async (context) => {
	if (context.provider.name !== 'playwright') return [];
	return takeStoryLibraryRuleUsage(context);
};
