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
	| { unstyled: true }
	| {
			unstyled?: false | undefined;
			variant?: ButtonVariant | undefined;
			color?: ButtonColor | undefined;
			/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
			radius?: Radius | undefined;
	  };
