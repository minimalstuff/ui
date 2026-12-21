import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { type IconButtonDefaults } from '#components/icon_button/icon_button_defaults';
import {
	BUTTON_COLOR_TOKENS,
	BUTTON_INTERACTIVE_CLASSES,
	BUTTON_LAYOUT_CLASSES,
	getButtonToneClasses,
	type ButtonColor,
	type ButtonVariant,
} from '#components/shared/button_styles';
import { CONTROL_MIN_SIZE } from '#components/shared/control_min_size';
import { DecorativeIcon } from '#components/shared/decorative_icon';
import type { IconValue } from '#components/shared/icon_value';
import {
	getRadiusClass,
	type Radius,
	type RadiusFamily,
} from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';
import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';

const SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-p-1',
	sm: 'ms-p-2',
	md: 'ms-p-2',
	lg: 'ms-p-3',
};

const ICON_SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-icon-size-4',
	sm: 'ms-icon-size-4',
	md: 'ms-icon-size-5',
	lg: 'ms-icon-size-6',
};

export type IconButtonBaseProps = ComponentPropsWithRef<'button'> & {
	/** The icon, hidden from assistive technologies: an icon class (`i-mdi-close`) or an element such as an `<svg>`. */
	icon: IconValue;
	/** The accessible name of the button: there is no visible text to give it one. */
	'aria-label': string;
	/** Text drawn next to the icon. Keep `aria-label` in step with it. */
	children?: ReactNode;
	/**
	 * Turns the button into a toggle: sets `aria-pressed` and a pressed look (dark fill and inset ring).
	 * Leave it `undefined` for a regular button (no attribute).
	 */
	pressed?: boolean | undefined;
} & IconButtonDefaults;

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
	/** The slot of the button: its own, or the part of another component it is. */
	slotName?: UISlotName | undefined;
};

/** @internal the button of `IconButton` with the radius family it reads when `radius` is absent and the slot it renders. Not part of the public API. */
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
		slotName = 'icon-button',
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
			{...slotAttribute(slotName)}
		>
			<DecorativeIcon
				icon={icon}
				className={clsx(ICON_SIZE_CLASSES[size], children && 'ms-mr-1')}
				slot="icon-button-icon"
			/>
			{children}
		</button>
	);
}
