import { type Radius } from '#components/shared/radius';

/** The props of `Highlight` that `UIProvider` can set for every highlighted text below it. */
export type HighlightDefaults = {
	/**
	 * Corner radius of each `<mark>`. Absent, it reads the `mark` family
	 * (`--ms-radius-mark`). Ignored when `unstyled` is set.
	 */
	radius?: Radius;
	/**
	 * Removes the library's classes from each `<mark>` (radius, background and
	 * text colours). `radius` then has no effect. Matches then rely on
	 * `markClassName` (or the browser's default `<mark>` style) to stay visible,
	 * so a consumer who resets `mark` styles must style `markClassName`.
	 */
	unstyled?: boolean;
	/** Applied to every `<mark>`, whether or not `unstyled` is set. */
	markClassName?: string;
};
