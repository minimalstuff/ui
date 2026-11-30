import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import {
	BUTTON_COLOR_TOKENS,
	BUTTON_INTERACTIVE_CLASSES,
	BUTTON_LAYOUT_CLASSES,
	getButtonToneClasses,
	type ButtonColor,
	type ButtonVariant,
} from '#components/shared/button_styles';
import { CONTROL_MIN_SIZE } from '#components/shared/control_min_size';
import {
	getRadiusClass,
	type Radius,
	type RadiusFamily,
} from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

const SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-p-1',
	sm: 'ms-p-2',
	md: 'ms-p-2',
	lg: 'ms-p-3',
};

const ICON_SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-w-4 ms-h-4',
	sm: 'ms-w-4 ms-h-4',
	md: 'ms-w-5 ms-h-5',
	lg: 'ms-w-6 ms-h-6',
};

type IconButtonStyle =
	| { unstyled: true }
	| {
			unstyled?: false | undefined;
			variant?: ButtonVariant | undefined;
			color?: ButtonColor | undefined;
			radius?: Radius | undefined;
	  };

export type IconButtonBaseProps = ComponentPropsWithRef<'button'> & {
	icon: string;
	'aria-label': string;
	size?: ControlSize | undefined;
	children?: ReactNode;
	/**
	 * Turns the button into a toggle: sets `aria-pressed` and a pressed look (dark fill and inset ring).
	 * Leave it `undefined` for a regular button (no attribute).
	 */
	pressed?: boolean | undefined;
} & IconButtonStyle;

// See Button's `FlatButtonStyle` for why this cast is here: it only widens
// the destructuring inside this implementation, not the public prop type.
type FlatIconButtonStyle = {
	unstyled?: boolean | undefined;
	variant?: ButtonVariant | undefined;
	color?: ButtonColor | undefined;
	/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
	radius?: Radius | undefined;
};

type IconButtonRootProps = IconButtonBaseProps & {
	radiusFamily?: RadiusFamily | undefined;
};

/** @internal the button of `IconButton` with the radius family it reads when `radius` is absent. Not part of the public API. */
export function IconButtonRoot(iconButtonProps: Readonly<IconButtonRootProps>) {
	const {
		icon,
		'aria-label': ariaLabel,
		unstyled = false,
		variant = 'outline',
		color = 'neutral',
		size = 'md',
		radius,
		radiusFamily = 'control',
		className,
		children,
		pressed,
		ref,
		...props
	} = iconButtonProps as IconButtonRootProps & FlatIconButtonStyle;
	const tokens = BUTTON_COLOR_TOKENS[color];

	return (
		<button
			ref={ref}
			type="button"
			aria-label={ariaLabel}
			aria-pressed={pressed}
			className={clsx(
				BUTTON_LAYOUT_CLASSES,
				!unstyled && [
					'ms-scheme ms-font-base',
					BUTTON_INTERACTIVE_CLASSES,
					'ms-border',
					CONTROL_MIN_SIZE,
					getRadiusClass(radius, radiusFamily),
					SIZE_CLASSES[size],
					getButtonToneClasses(color, variant, pressed ?? false),
					tokens.focusOutline,
				],
				className
			)}
			{...props}
		>
			<span
				className={clsx(icon, ICON_SIZE_CLASSES[size], children && 'ms-mr-1')}
			/>
			{children}
		</button>
	);
}
