import {
	type ButtonColor,
	type ButtonVariant,
} from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

/** The props of `SidebarToggle` that `UIProvider` can set for every sidebar toggle. */
export type SidebarToggleDefaults = {
	/** Defaults to `sm`. */
	size?: ControlSize;
	/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Defaults to `ghost`, a button without a border. */
	variant?: ButtonVariant;
	/** The colour of the button, among the colours of `Button`. */
	color?: ButtonColor;
	/** Strips the library's styling; `variant`, `color` and `radius` are ignored when it is set. */
	unstyled?: boolean;
	/** Class on the button. */
	className?: string;
};
