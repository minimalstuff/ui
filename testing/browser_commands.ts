import type {
	DeriveExpectation,
	DeriveExpectationRequest,
	DeriveFixture,
} from '#node-scripts/derive_fixture_types.ts';
import type { StoryMedia } from '#node-scripts/story_media.ts';
import type { StyleCheckReport } from '#node-scripts/style_check_report.ts';
import type {
	LibraryDeclaration,
	RuleUsageReport,
} from '#node-scripts/style_check_types.ts';
import type {
	ForcedState,
	StorySnapshot,
} from '#node-scripts/style_snapshot_types.ts';
import type { ProbeTheme } from '#theme/build_probe_theme.ts';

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
		/** The probe theme of the style check, built from the token manifest. */
		readProbeTheme: () => Promise<ProbeTheme>;
		/** The declarations of the library stylesheet that apply to the elements tagged `data-ms-check-id`. */
		readLibraryDeclarations: () => Promise<LibraryDeclaration[]>;
		/** Starts the CSS rule usage tracking of the page. */
		startRuleUsageTracking: () => Promise<void>;
		/** Starts the CSS rule usage tracking over: the rules matched so far are forgotten. */
		restartRuleUsageTracking: () => Promise<void>;
		/** The library rules that matched an element since the previous call. */
		takeRuleUsage: () => Promise<RuleUsageReport[]>;
		/** Sets the reduced motion and forced colours the page sees. */
		emulateStoryMedia: (media: StoryMedia) => Promise<void>;
		/** The built stylesheets, the guard of `derive.css` and the derived tokens with their group. */
		readDeriveFixture: () => Promise<DeriveFixture>;
		/** What the formulas give every derived token for some base colours. */
		deriveExpectedColors: (
			request: DeriveExpectationRequest
		) => Promise<DeriveExpectation>;
		/** Writes the style check report of one story to the report directory. */
		writeStyleCheckReport: (
			storyName: string,
			report: StyleCheckReport
		) => Promise<void>;
	}
}
