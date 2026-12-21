import clsx from 'clsx';
import type { MouseEventHandler, ReactNode, Ref } from 'react';

import { ButtonBase } from '#components/button/button_base';
import { IconButtonWithTooltip } from '#components/icon_button/icon_button_with_tooltip';
import { MenuBase } from '#components/menu/menu_base';
import { type ButtonStyle } from '#components/shared/button_style';
import {
	type ButtonColor,
	type ButtonVariant,
} from '#components/shared/button_styles';
import type { IconValue } from '#components/shared/icon_value';
import { type Radius } from '#components/shared/radius';
import { slotAttribute } from '#components/shared/ui_slot';
import { type SplitButtonDefaults } from '#components/split_button/split_button_defaults';
import {
	getTriggerHalfClasses,
	MAIN_HALF_CLASSES,
	SPLIT_HALF_FOCUS_CLASSES,
} from '#components/split_button/split_button_styles';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

const DEFAULT_MENU_ICON = 'ms-icon-chevron-down';

export type SplitButtonProps = {
	/** Label of the main button. */
	children: ReactNode;
	/** Called when the main button is clicked. */
	onClick?: MouseEventHandler<HTMLButtonElement>;
	/** `MenuItem`s, `MenuGroup`s and `MenuSeparator`s offered by the chevron trigger. */
	menu: ReactNode;
	/** Accessible name of the chevron trigger, also shown as its tooltip. */
	menuLabel: string;
	/** Icon of the chevron trigger: an icon class or an element such as an `<svg>`. Defaults to a chevron pointing down. */
	menuIcon?: IconValue;
	/** Icon before the label of the main button: an icon class or an element such as an `<svg>`. */
	startIcon?: IconValue;
	/** Shows the main button's loading state and keeps the menu closed. */
	loading?: boolean;
	/** Disables both halves. */
	disabled?: boolean;
	/** Accessible name of the group formed by both halves. */
	'aria-label'?: string;
	/** Id of the element that names the group. Takes precedence over `aria-label`. */
	'aria-labelledby'?: string;
	/** Ref to the main button. */
	ref?: Ref<HTMLButtonElement>;
} & SplitButtonDefaults;

export type { SplitButtonDefaults } from '#components/split_button/split_button_defaults';

// See Button's `FlatButtonStyle` for why this cast is here.
type FlatSplitButtonStyle = {
	unstyled?: boolean;
	variant?: ButtonVariant;
	color?: ButtonColor;
	/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
};

/**
 * A primary action joined to a chevron `Menu` trigger that offers secondary
 * variants of that action. Both halves share variant, color, size and radius:
 * the inner corners are square. The menu cannot open while `disabled` or
 * `loading`; while loading, the trigger stays focusable as `aria-disabled`.
 */
export function SplitButton(splitButtonProps: Readonly<SplitButtonProps>) {
	const mergedProps = useComponentDefaults('SplitButton', splitButtonProps);
	const {
		children,
		onClick,
		menu,
		menuLabel,
		menuIcon = DEFAULT_MENU_ICON,
		menuAlign = 'end',
		startIcon,
		size = 'md',
		loading = false,
		disabled = false,
		'aria-label': ariaLabel,
		'aria-labelledby': ariaLabelledby,
		className,
		mainButtonClassName,
		menuButtonClassName,
		ref,
		unstyled = false,
		variant = 'solid',
		color = 'primary',
		radius,
	} = mergedProps as SplitButtonProps & FlatSplitButtonStyle;
	const styleProps: ButtonStyle = unstyled
		? { unstyled: true }
		: { variant, color, radius };

	const trigger = (
		<IconButtonWithTooltip
			slotName="split-button-trigger"
			icon={menuIcon}
			aria-label={menuLabel}
			tooltip
			size={size}
			disabled={disabled}
			aria-disabled={(loading && !disabled) || undefined}
			className={clsx(
				!unstyled && [
					SPLIT_HALF_FOCUS_CLASSES,
					getTriggerHalfClasses(variant, color),
				],
				menuButtonClassName
			)}
			{...styleProps}
		/>
	);

	return (
		<div
			role="group"
			aria-label={ariaLabel}
			aria-labelledby={ariaLabelledby}
			className={clsx('ms-scheme ms-font-base ms-inline-flex', className)}
			{...slotAttribute('split-button')}
		>
			<ButtonBase
				slotName="split-button-main"
				ref={ref}
				size={size}
				startIcon={startIcon}
				loading={loading}
				disabled={disabled}
				onClick={onClick}
				className={clsx(
					!unstyled && [SPLIT_HALF_FOCUS_CLASSES, MAIN_HALF_CLASSES],
					mainButtonClassName
				)}
				{...styleProps}
			>
				{children}
			</ButtonBase>
			<MenuBase
				slotPrefix="split-button-menu"
				trigger={trigger}
				align={menuAlign}
				radius={radius}
				disabled={disabled || loading}
			>
				{menu}
			</MenuBase>
		</div>
	);
}
