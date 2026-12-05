import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

/** `'wide'` hides the label of an option with an icon below the `sm` breakpoint, for screen readers only; forced colors keeps it visible. */
export type SegmentedControlLabelVisibility = 'always' | 'wide';

/** The props of `SegmentedControl` that `UIProvider` can set for every segmented control below it. */
export type SegmentedControlDefaults = {
	/** `'sm'` by default. */
	size?: ControlSize;
	/** Corner radius of the track and of the selection. Absent, the `tag` family (`--ms-radius-tag`). */
	radius?: Radius;
	/** Stretches the control, with options of equal width. */
	fullWidth?: boolean;
	/** `'always'` by default. */
	labelVisibility?: SegmentedControlLabelVisibility;
	/** Strips the surfaces, colours, spacing, radius and selection indicator, the focus outline stays: style the checked option yourself. */
	unstyled?: boolean;
	/** Class on the `<fieldset>`. */
	className?: string;
};
