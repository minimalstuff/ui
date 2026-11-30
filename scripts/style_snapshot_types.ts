export const FORCED_STATES = [
	'hover',
	'focus-visible',
	'focus',
	'active',
] as const;

export type ForcedState = (typeof FORCED_STATES)[number];

export const STYLE_TARGETS = [
	'self',
	'::before',
	'::after',
	'::placeholder',
] as const;

export type StyleTarget = (typeof STYLE_TARGETS)[number];

/** Computed property name to computed value. */
export type StyleValues = Readonly<Record<string, string>>;

/** Styles of one element and of its captured pseudo-elements. */
export type ElementStyles = Readonly<Partial<Record<StyleTarget, StyleValues>>>;

/** DOM path from `body` to element styles. */
export type DocumentStyles = Readonly<Record<string, ElementStyles>>;

/**
 * Snapshot of one story. `rest` omits values equal to the CSS initial value.
 * Each forced state only holds the properties that differ from the rest capture.
 */
export type StorySnapshot = {
	readonly rest: DocumentStyles;
	readonly states: Readonly<Partial<Record<ForcedState, DocumentStyles>>>;
};

export type StoryLocation = {
	readonly instance: string;
	readonly storyFile: string;
	readonly story: string;
};

export type SnapshotEntry = StoryLocation & {
	readonly snapshot: StorySnapshot;
};
