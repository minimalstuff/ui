import clsx from 'clsx';
import {
	type ComponentPropsWithRef,
	type MouseEvent,
	type ReactNode,
	useId,
} from 'react';

import { buttonClassName } from '#components/button/button_class_name';
import { type ButtonDefaults } from '#components/button/button_defaults';
import {
	type ButtonColor,
	type ButtonVariant,
} from '#components/shared/button_styles';
import { DecorativeIcon } from '#components/shared/decorative_icon';
import { FIELD_DESCRIPTION_TEXT } from '#components/shared/field_styles';
import type { IconValue } from '#components/shared/icon_value';
import { joinIds } from '#components/shared/join_ids';
import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';
import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';
import { useLabels } from '#components/ui_provider/use_labels';

export type {
	ButtonColor,
	ButtonVariant,
} from '#components/shared/button_styles';

const ICON_SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-icon-size-3.5',
	sm: 'ms-icon-size-4',
	md: 'ms-icon-size-4',
	lg: 'ms-icon-size-5',
};

export type ButtonProps = Omit<ComponentPropsWithRef<'button'>, 'children'> & {
	/** The label. */
	children: ReactNode;
	/** Disables the native button: it leaves the tab order. See `disabledReason` to keep it focusable. */
	disabled?: boolean | undefined;
	/**
	 * Shows a spinner, marks the button busy and blocks activation (click, Enter,
	 * Space, form submit). Unlike `disabled`, the button keeps focus and stays in
	 * the tab order, exposed as `aria-disabled`.
	 */
	loading?: boolean | undefined;
	/**
	 * Keeps the button focusable but inert while the user cannot act yet, and
	 * says why: the reason is shown below the button and is its accessible
	 * description. Activation (click, Enter, Space, form submit) is blocked and
	 * the button is exposed as `aria-disabled`. Use it instead of `disabled`
	 * when the user needs to know why. An empty string means not blocked, and
	 * `disabled` takes precedence (native disabled, no hint). The button is
	 * wrapped in a `<span>` whenever the prop is passed, even as `undefined` or
	 * `''`, so focus survives the reason coming and going; without an active
	 * reason the wrapper has `display: contents`. A conditional spread
	 * (`{...(x ? { disabledReason } : {})}`) defeats this, so pass the prop always.
	 */
	disabledReason?: string | undefined;
	/**
	 * Turns the button into a toggle: sets `aria-pressed` and a pressed look (dark fill and inset ring).
	 * Leave it `undefined` for a regular button (no attribute).
	 */
	pressed?: boolean | undefined;
	/** Icon drawn before the label, hidden from assistive technologies: an icon class (`i-mdi-plus`) or an element such as an `<svg>`. Replaced by the spinner while `loading`. */
	startIcon?: IconValue | undefined;
	/** Icon drawn after the label, hidden from assistive technologies: an icon class (`i-mdi-arrow-right`) or an element such as an `<svg>`. Not drawn while `loading`. */
	endIcon?: IconValue | undefined;
} & ButtonDefaults;

/** The props of `ButtonBase`: those of `Button`, plus the slot it renders when it is a part of another component. */
export type ButtonBaseProps = ButtonProps & {
	slotName?: UISlotName | undefined;
};

// Widens `ButtonStyle`'s two branches to all-optional for destructuring below:
// the public `ButtonProps` union still rejects `unstyled` combined with the
// other style props at every call site, this is purely an internal ergonomics
// bridge past that same union once we're inside the implementation.
type FlatButtonStyle = {
	unstyled?: boolean | undefined;
	variant?: ButtonVariant | undefined;
	color?: ButtonColor | undefined;
	/** Corner radius. Absent, it reads the `control` family (`--ms-radius-control`); a step reads `--ms-radius-<step>`. */
	radius?: Radius | undefined;
};

/**
 * @internal the button of `Button` without the `UIProvider` defaults of its
 * type. The library renders it inside another component (`ConfirmModal`, the
 * halves of `SplitButton`, a toast action), so that `Button: { size }` never
 * reaches a button that is a part of something else. `slotName` names that part.
 */
export function ButtonBase(buttonProps: Readonly<ButtonBaseProps>) {
	const {
		unstyled = false,
		variant = 'solid',
		color = 'primary',
		size = 'md',
		radius,
		children,
		className,
		fullWidth = false,
		loading = false,
		pressed,
		startIcon,
		endIcon,
		disabled,
		disabledReason,
		onClick,
		slotName = 'button',
		'aria-describedby': ariaDescribedby,
		'aria-label': ariaLabel,
		...props
	} = buttonProps as ButtonBaseProps & FlatButtonStyle;
	const labels = useLabels();
	const hasAriaLabel = ariaLabel !== undefined;
	const accessibleLabel =
		loading && hasAriaLabel ? `${ariaLabel} ${labels.loading}` : ariaLabel;
	const iconSizeClass = ICON_SIZE_CLASSES[size];
	const reasonId = useId();
	const hasReasonProp = 'disabledReason' in buttonProps;
	const hasReason = !disabled && Boolean(disabledReason);
	const isBlocked = loading || hasReason;

	const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
		if (isBlocked) {
			event.preventDefault();
			return;
		}
		onClick?.(event);
	};

	const button = (
		<button
			type="button"
			className={buttonClassName({
				variant,
				color,
				size,
				radius,
				fullWidth,
				pressed,
				unstyled,
				className,
			})}
			disabled={disabled}
			aria-disabled={(isBlocked && !disabled) || undefined}
			aria-busy={loading || undefined}
			aria-pressed={pressed}
			aria-label={accessibleLabel}
			aria-describedby={joinIds(ariaDescribedby, hasReason && reasonId)}
			{...props}
			{...slotAttribute(slotName)}
			onClick={handleClick}
		>
			{loading && (
				<>
					<span
						className={clsx(
							'ms-icon-loading-dots ms-spinner-animated',
							iconSizeClass
						)}
						aria-hidden="true"
						{...slotAttribute('button-spinner')}
					/>
					<span
						className={clsx('ms-icon-loading ms-spinner-static', iconSizeClass)}
						aria-hidden="true"
						{...slotAttribute('button-spinner')}
					/>
				</>
			)}
			{!loading && startIcon && (
				<DecorativeIcon
					icon={startIcon}
					className={iconSizeClass}
					slot="button-icon"
				/>
			)}
			{children}
			{loading && !hasAriaLabel && (
				<span className="ms-sr-only">{labels.loading}</span>
			)}
			{!loading && endIcon && (
				<DecorativeIcon
					icon={endIcon}
					className={iconSizeClass}
					slot="button-icon"
				/>
			)}
		</button>
	);

	if (!hasReasonProp) return button;

	return (
		<span
			className={reasonWrapperClassName(hasReason, fullWidth)}
			{...slotAttribute('button-wrapper')}
		>
			{button}
			{hasReason && (
				<span
					id={reasonId}
					className={clsx(FIELD_DESCRIPTION_TEXT, 'ms-block')}
					{...slotAttribute('button-reason')}
				>
					{disabledReason}
				</span>
			)}
		</span>
	);
}

function reasonWrapperClassName(
	hasReason: boolean,
	fullWidth: boolean
): string {
	if (!hasReason) return 'ms-contents';
	return clsx(
		'ms-gap-1',
		fullWidth
			? 'ms-flex ms-w-full ms-flex-col'
			: 'ms-inline-flex ms-flex-col ms-items-start'
	);
}
