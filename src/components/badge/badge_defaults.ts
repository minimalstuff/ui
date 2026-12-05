import { type ButtonColor } from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

export type BadgeVariant = 'solid' | 'outline' | 'subtle';

export type BadgeShape = 'label' | 'count';

/** The props of `Badge` that `UIProvider` can set for every badge below it. */
export type BadgeDefaults = {
	color?: ButtonColor;
	variant?: BadgeVariant;
	size?: ControlSize;
	/**
	 * `'label'` (default) fits its text. `'count'` is a counter: a fixed height
	 * per `size`, a minimum width equal to it, and centred semibold tabular
	 * digits.
	 */
	shape?: BadgeShape;
	/** Corner radius. Absent, it reads the `tag` family (`--ms-radius-tag`), or `pill` (`--ms-radius-pill`) for a count; a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/**
	 * Strips the library's styling and keeps only `inline-flex items-center`.
	 * `color`, `variant`, `size`, `shape`, `radius` and the `--ms-badge-*`
	 * hooks then have no effect.
	 */
	unstyled?: boolean;
	className?: string;
};
