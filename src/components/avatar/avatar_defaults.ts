import { type ButtonColor } from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

/** The props of `Avatar` that `UIProvider` can set for every avatar below it. */
export type AvatarDefaults = {
	/** Width and height of the avatar. */
	size?: ControlSize;
	/** Colour of the filled circle behind the initial. A picture covers it. */
	color?: ButtonColor;
	/** Corner radius. Absent, it reads the `pill` family (`--ms-radius-pill`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Strips colour, border and radius; keeps the size. */
	unstyled?: boolean;
	/** Class on the avatar. */
	className?: string;
};
