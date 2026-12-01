import { type Radius } from '#components/shared/radius';

/** The props of `Checkbox` that `UIProvider` can set for every checkbox below it. */
export type CheckboxDefaults = {
	/** Corner radius. Absent, it reads the `selector` family (`--ms-radius-selector`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	unstyled?: boolean;
	fullWidth?: boolean;
	variant?: 'inline' | 'card';
	/** Class on the visible box. */
	className?: string;
	/** Class on the element around the box, the label, the description and the error. */
	wrapperClassName?: string;
};
