import { type OptionLabelOverflow } from '#components/shared/option_label_overflow';
import { type Radius } from '#components/shared/radius';

/** The props of `MultiCombobox` that `UIProvider` can set for every multi combobox below it. */
export type MultiComboboxDefaults = {
	/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Strips the library's styling and the clear button on the trigger: your classes draw the rest. */
	unstyled?: boolean;
	/** Class on the trigger that shows the selected values. */
	className?: string;
	/** Class on the element around the label, the trigger, the description and the error. */
	wrapperClassName?: string;
	/**
	 * Classes for the dropdown panel, applied last so they can override its
	 * defaults, for example a width wider than the field when option labels are
	 * long (`w-96`, `min-w-80`). The panel is kept inside the viewport.
	 */
	dropdownClassName?: string;
	/**
	 * How option labels that do not fit on one line are shown.
	 * - `'wrap'` (default): labels wrap; every option is rendered, so lists of thousands of options open slower.
	 * - `'wrap-active'`: labels are truncated with a native tooltip, except the active option, which wraps in full; long lists only render the visible options. Recommended for long lists.
	 * - `'truncate'`: every label is truncated with a native tooltip, the active one included; keyboard and zoom users can no longer read long labels (WCAG 1.4.10), use only for labels known to be short.
	 */
	optionLabelOverflow?: OptionLabelOverflow;
};
