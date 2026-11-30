import clsx from 'clsx';

import {
	BUTTON_COLOR_TOKENS,
	BUTTON_INTERACTIVE_CLASSES,
	BUTTON_LAYOUT_CLASSES,
	getButtonToneClasses,
	type ButtonColor,
	type ButtonVariant,
} from '#components/shared/button_styles';
import { CONTROL_MIN_HEIGHT } from '#components/shared/control_min_size';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

const SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-px-2 ms-py-1 ms-text-xs',
	sm: 'ms-px-3 ms-py-1.5 ms-text-sm',
	md: 'ms-px-4 ms-py-2 ms-text-sm',
	lg: 'ms-px-4 ms-py-3 ms-text-base',
};

export type ButtonClassNameOptions = {
	variant?: ButtonVariant;
	color?: ButtonColor;
	size?: ControlSize;
	/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	fullWidth?: boolean;
	/**
	 * Applies the pressed look, for a real `<button>` toggle paired with
	 * `aria-pressed`. Never put `aria-pressed` on a link (not allowed on role
	 * link): on an `<a>`, pair the selected look with `aria-current`, for
	 * example `aria-current="page"`.
	 */
	pressed?: boolean;
	/** Keeps only the layout classes, like `Button`'s `unstyled` prop. */
	unstyled?: boolean;
	className?: string;
};

/**
 * The exact class string `Button` renders, for styling another element as a
 * button, typically a router `<Link>` or an `<a>`. Keyboard focus ring included.
 * For a selected link, add `pressed` and `aria-current`, not `aria-pressed`.
 */
export function buttonClassName(
	options: Readonly<ButtonClassNameOptions> = {}
): string {
	const {
		variant = 'solid',
		color = 'primary',
		size = 'md',
		radius,
		fullWidth = false,
		pressed = false,
		unstyled = false,
		className,
	} = options;

	return clsx(
		BUTTON_LAYOUT_CLASSES,
		!unstyled && [
			'ms-scheme',
			BUTTON_INTERACTIVE_CLASSES,
			'ms-gap-2 ms-font-medium ms-border',
			CONTROL_MIN_HEIGHT,
			getRadiusClass(radius, 'control'),
			SIZE_CLASSES[size],
			getButtonToneClasses(color, variant, pressed),
			BUTTON_COLOR_TOKENS[color].focusOutline,
		],
		fullWidth && 'ms-w-full',
		className
	);
}
