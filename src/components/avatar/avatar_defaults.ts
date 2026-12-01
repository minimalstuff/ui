import { type ButtonColor } from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

/** The props of `Avatar` that `UIProvider` can set for every avatar below it. */
export type AvatarDefaults = {
	size?: ControlSize;
	color?: ButtonColor;
	/** Corner radius. Absent, it reads the `pill` family (`--ms-radius-pill`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	unstyled?: boolean;
	className?: string;
};
