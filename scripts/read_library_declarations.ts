import type { BrowserCommand } from 'vitest/node';

import { readStoryLibraryDeclarations } from '#node-scripts/read_story_library_declarations.ts';

/**
 * The declarations of the library's stylesheet that apply to the elements
 * tagged with `data-ms-check-id`, as the browser matched them.
 */
export const readLibraryDeclarations: BrowserCommand<[]> = async (context) => {
	if (context.provider.name !== 'playwright') return [];
	return readStoryLibraryDeclarations(context);
};
