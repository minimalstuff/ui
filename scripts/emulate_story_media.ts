import type { BrowserCommand } from 'vitest/node';

import { getStoryCdpSession } from '#node-scripts/story_cdp_session.ts';
import type { StoryMedia } from '#node-scripts/story_media.ts';

/** Sets the media features the page sees: reduced motion and forced colours. */
export const emulateStoryMedia: BrowserCommand<[media: StoryMedia]> = async (
	context,
	media
) => {
	if (context.provider.name !== 'playwright') return;
	const { session } = await getStoryCdpSession(context);
	await session.send('Emulation.setEmulatedMedia', {
		features: [
			{ name: 'prefers-reduced-motion', value: media.reducedMotion },
			{ name: 'forced-colors', value: media.forcedColors },
		],
	});
};
