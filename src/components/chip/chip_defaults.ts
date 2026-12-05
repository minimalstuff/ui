import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

/** The props of `Chip` that `UIProvider` can set for every chip below it. */
export type ChipDefaults = {
	/** `'sm'` by default. */
	size?: ControlSize;
	/** Corner radius. Absent, the `tag` family (`--ms-radius-tag`). */
	radius?: Radius;
	/** Strips the surface, border, colours, spacing and radius; the layout and the disabled state stay. */
	unstyled?: boolean;
	className?: string;
};
