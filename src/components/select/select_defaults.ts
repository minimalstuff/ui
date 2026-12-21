import { type Radius } from '#components/shared/radius';

/** The props of `Select` that `UIProvider` can set for every select below it. */
export type SelectDefaults = {
	/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Strips the library's styling: only the classes you give draw the field. */
	unstyled?: boolean;
	/** Class on the `<select>` element. */
	className?: string;
	/** Class on the element around the label, the select, the description and the error. */
	wrapperClassName?: string;
};
