import { type Radius } from '#components/shared/radius';

/** The props of `Textarea` that `UIProvider` can set for every textarea below it. */
export type TextareaDefaults = {
	/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Strips the library's styling: only the classes you give draw the field. */
	unstyled?: boolean;
	/** Class on the `<textarea>` element. */
	className?: string;
	/** Class on the element around the label, the textarea, the description and the error. */
	wrapperClassName?: string;
};
