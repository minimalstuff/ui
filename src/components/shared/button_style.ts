import {
	type ButtonColor,
	type ButtonVariant,
} from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';

/**
 * The look of a button-like component (`Button`, `IconButton`, `SplitButton`,
 * `CopyButton`): either `unstyled`, which excludes the other props, or any
 * mix of `variant`, `color` and `radius`.
 */
export type ButtonStyle =
	| {
			/** Strips the library's styling, so your own classes draw the element. Excludes `variant`, `color` and `radius`. */
			unstyled: true;
	  }
	| {
			unstyled?: false | undefined;
			/**
			 * Visual weight, chosen by the role of the action:
			 * - `solid` (the default of `Button`): the primary action, one per view or dialog.
			 * - `subtle`: secondary actions, Cancel included.
			 * - `outline`: actions on a tinted surface (`Alert`, `Notice`), where a
			 *   subtle fill would not show, and toggle buttons (`pressed`).
			 * - `ghost`: repeated or dense controls (toolbar, list row, header).
			 */
			variant?: ButtonVariant | undefined;
			/** Colour intent. `primary` for `Button` when absent. */
			color?: ButtonColor | undefined;
			/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
			radius?: Radius | undefined;
	  };
