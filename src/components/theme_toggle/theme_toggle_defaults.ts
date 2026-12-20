import { type ButtonVariant } from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';

/** The props of `ThemeToggle` that `UIProvider` can set for every theme toggle below it. */
export type ThemeToggleDefaults = {
	/** Size of the button and of its icon. */
	size?: 'sm' | 'md' | 'lg';
	/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Look of the button. */
	variant?: ButtonVariant;
	/**
	 * Strips the library's styling, including the icon colours. `variant` and
	 * `radius` are ignored when it is set. The view transition still runs.
	 */
	unstyled?: boolean;
	/** Class on the button. */
	className?: string;
};
