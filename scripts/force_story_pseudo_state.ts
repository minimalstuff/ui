import type { BrowserCommand } from 'vitest/node';

import { forcePseudoStateOnStory } from '#node-scripts/story_pseudo_state_session.ts';
import type { ForcedState } from '#node-scripts/style_snapshot_types.ts';

/**
 * Forces a pseudo-class (`:hover`, `:focus-visible`...) on every element of
 * the story document through the Chrome DevTools Protocol.
 */
export const forceStoryPseudoState: BrowserCommand<
	[state: ForcedState]
> = async (context, state) => {
	if (context.provider.name !== 'playwright') return;
	await forcePseudoStateOnStory(context, state);
};
