import type {
	ForcedState,
	StorySnapshot,
} from '#node-scripts/style_snapshot_types.ts';

declare module 'vitest/browser' {
	interface BrowserCommands {
		/** Moves the real mouse cursor to a point outside the story document. */
		movePointerOutOfStory: () => Promise<void>;
		/** Forces a pseudo-class on every element of the story document. */
		forceStoryPseudoState: (state: ForcedState) => Promise<void>;
		/** Clears the pseudo-classes forced by `forceStoryPseudoState`. */
		clearStoryPseudoStates: () => Promise<void>;
		/** Writes the style snapshot of one story to the snapshot directory. */
		writeStyleSnapshot: (
			storyName: string,
			snapshot: StorySnapshot
		) => Promise<void>;
	}
}
