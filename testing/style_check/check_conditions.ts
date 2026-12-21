import type { StoryMedia } from '#node-scripts/story_media.ts';
import {
	FORCED_STATES,
	type ForcedState,
} from '#node-scripts/style_snapshot_types.ts';

/** A way of looking at a story: the media the page sees, the viewport width and the pseudo-class forced on every element. */
export type CheckCondition = {
	readonly label: string;
	readonly media: StoryMedia;
	readonly forcedState?: ForcedState;
	/** `undefined` keeps the width of the browser instance. */
	readonly viewportWidth?: number;
};

const REDUCED_MOTION: StoryMedia = {
	reducedMotion: 'reduce',
	forcedColors: 'none',
};
const FULL_MOTION: StoryMedia = {
	reducedMotion: 'no-preference',
	forcedColors: 'none',
};
const FORCED_COLORS: StoryMedia = {
	reducedMotion: 'reduce',
	forcedColors: 'active',
};

/** One width per `min-width` breakpoint of the library's shortcuts (`sm`, `lg`, `xl`). */
const WIDE_VIEWPORT_WIDTHS = [700, 1100, 1300] as const;

function listStateConditions(
	label: string,
	media: StoryMedia
): CheckCondition[] {
	return [
		{ label: `${label} rest`, media },
		...FORCED_STATES.map((forcedState) => ({
			label: `${label} ${forcedState}`,
			media,
			forcedState,
		})),
	];
}

/** A story that is not a state story is looked at once, at rest, with the reduced motion the browser instance sets. */
export const REST_CONDITIONS: readonly CheckCondition[] = [
	{ label: 'rest', media: REDUCED_MOTION },
];

/**
 * A state story is looked at with and without reduced motion, once per
 * forced pseudo-class, at the widths of the breakpoints, and with forced
 * colours, so every media variant of the stylesheet applies somewhere.
 */
export const STATE_CONDITIONS: readonly CheckCondition[] = [
	...listStateConditions('reduced motion', REDUCED_MOTION),
	...listStateConditions('full motion', FULL_MOTION),
	...WIDE_VIEWPORT_WIDTHS.map((viewportWidth) => ({
		label: `${viewportWidth}px wide`,
		media: REDUCED_MOTION,
		viewportWidth,
	})),
	{ label: 'forced colors', media: FORCED_COLORS },
];
