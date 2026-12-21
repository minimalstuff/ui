import { type Radius } from '#components/shared/radius';

/** The props of `Checkbox` that `UIProvider` can set for every checkbox below it. */
export type CheckboxDefaults = {
	/** Corner radius. Absent, it reads the `selector` family (`--ms-radius-selector`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Strips the built-in border and background of the box: your classes draw it. */
	unstyled?: boolean;
	/** Stretches the wrapper to the full width of its container. */
	fullWidth?: boolean;
	/** `'inline'` (default) is a plain control; `'card'` wraps the label and the description in a bordered card. */
	variant?: 'inline' | 'card';
	/** Class on the visible box. */
	className?: string;
	/** Class on the element around the box, the label, the description and the error. */
	wrapperClassName?: string;
};
