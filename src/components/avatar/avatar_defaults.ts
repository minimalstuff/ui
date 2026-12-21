import { type AvatarColor } from '#components/avatar/avatar_color';
import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

/** The props of `Avatar` that `UIProvider` can set for every avatar below it. */
export type AvatarDefaults = {
	/** Width and height of the avatar. */
	size?: ControlSize;
	/** A tone, or `auto` to pick one of six colours from the name. A picture covers the circle. */
	color?: AvatarColor;
	/** Corner radius. Absent, it reads the `pill` family (`--ms-radius-pill`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Strips colour, border and radius; keeps the size. */
	unstyled?: boolean;
	/** Class on the avatar. */
	className?: string;
};
