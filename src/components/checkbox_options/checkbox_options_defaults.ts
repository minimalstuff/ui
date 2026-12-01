import { type Radius } from '#components/shared/radius';

/** The props of `CheckboxOptions` that `UIProvider` can set for every checkbox group below it. */
export type CheckboxOptionsDefaults = {
	orientation?: 'vertical' | 'horizontal';
	/** Corner radius. Absent, it reads the `panel` family (`--ms-radius-panel`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	unstyled?: boolean;
	/** Class on every option row. */
	className?: string;
	/** Class on the fieldset around the legend, the options and the error. */
	wrapperClassName?: string;
};
