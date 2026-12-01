import { type ButtonColor } from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

export type BadgeVariant = 'solid' | 'outline' | 'subtle';

/** The props of `Badge` that `UIProvider` can set for every badge below it. */
export type BadgeDefaults = {
	color?: ButtonColor;
	variant?: BadgeVariant;
	size?: ControlSize;
	/** Corner radius. Absent, it reads the `tag` family (`--ms-radius-tag`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/**
	 * Strips the library's styling and keeps only `inline-flex items-center`.
	 * `color`, `variant`, `size` and `radius` then have no effect.
	 */
	unstyled?: boolean;
	className?: string;
};
