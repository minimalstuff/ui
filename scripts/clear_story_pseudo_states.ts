import type { BrowserCommand } from 'vitest/node';

import { clearPseudoStatesOnStory } from '#node-scripts/story_pseudo_state_session.ts';

/** Clears every pseudo-class forced by `forceStoryPseudoState`. */
export const clearStoryPseudoStates: BrowserCommand<[]> = async (context) => {
	if (context.provider.name !== 'playwright') return;
	await clearPseudoStatesOnStory(context);
};
