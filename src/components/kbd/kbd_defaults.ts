import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

/** The props of `Kbd` that `UIProvider` can set for every key below it. */
export type KbdDefaults = {
	/** Text size and padding. */
	size?: ControlSize;
	/** Corner radius. Absent, it reads `--ms-kbd-radius`, which falls back to the `selector` family (`--ms-radius-selector`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Strips the surface, border, text colour, weight, case and radius; the size (padding and text size) and the monospace font of the reset stay. */
	unstyled?: boolean;
	/** Class on the key. */
	className?: string;
};
