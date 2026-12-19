import { BUTTON_FOCUS_OUTLINE } from '#components/shared/focus_styles';

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'subtle';
export type ButtonColor =
	| 'primary'
	| 'neutral'
	| 'danger'
	| 'success'
	| 'warning'
	| 'info';

interface ButtonColorTokens {
	solid: string;
	outline: string;
	ghost: string;
	subtle: string;
	/** Look of a pressed button in any variant: a dark fill plus an inset ring, so the state never relies on colour alone. */
	pressedSolid: string;
	focusOutline: string;
}

export const BUTTON_COLOR_TOKENS: Record<ButtonColor, ButtonColorTokens> = {
	primary: {
		solid:
			'ms-border-transparent ms-bg-primary ms-text-on-primary interactive:hover:ms-bg-primary-hover interactive:active:ms-bg-primary-active',
		outline:
			'ms-border-primary-border ms-bg-transparent ms-text-primary-ink interactive:hover:ms-bg-primary-soft interactive:active:ms-bg-primary-soft-hover',
		ghost:
			'ms-border-transparent ms-bg-transparent ms-text-primary-ink interactive:hover:ms-bg-primary-soft interactive:active:ms-bg-primary-soft-hover',
		subtle:
			'ms-border-transparent ms-bg-primary-soft ms-text-primary-ink interactive:hover:ms-bg-primary-soft-hover interactive:active:ms-bg-primary-soft-active',
		pressedSolid:
			'ms-border-transparent ms-bg-primary-active ms-text-on-primary ms-ring-focus-width ms-ring-inset ms-ring-on-primary',
		focusOutline: 'focus-visible:ms-outline-focus',
	},
	neutral: {
		solid:
			'ms-border-transparent ms-bg-neutral ms-text-on-neutral interactive:hover:ms-bg-neutral-hover interactive:active:ms-bg-neutral-active',
		outline:
			'ms-border-neutral-border ms-bg-transparent ms-text-neutral-ink interactive:hover:ms-bg-neutral-soft interactive:active:ms-bg-neutral-soft-hover',
		ghost:
			'ms-border-transparent ms-bg-transparent ms-text-neutral-ink interactive:hover:ms-bg-neutral-soft interactive:active:ms-bg-neutral-soft-hover',
		subtle:
			'ms-border-transparent ms-bg-neutral-soft ms-text-neutral-ink interactive:hover:ms-bg-neutral-soft-hover interactive:active:ms-bg-neutral-soft-active',
		pressedSolid:
			'ms-border-transparent ms-bg-neutral-active ms-text-on-neutral-active ms-ring-focus-width ms-ring-inset ms-ring-on-neutral-active',
		focusOutline: 'focus-visible:ms-outline-focus',
	},
	danger: {
		solid:
			'ms-border-transparent ms-bg-danger ms-text-on-danger interactive:hover:ms-bg-danger-hover interactive:active:ms-bg-danger-active',
		outline:
			'ms-border-danger-border ms-bg-transparent ms-text-danger-ink interactive:hover:ms-bg-danger-soft interactive:active:ms-bg-danger-soft-hover',
		ghost:
			'ms-border-transparent ms-bg-transparent ms-text-danger-ink interactive:hover:ms-bg-danger-soft interactive:active:ms-bg-danger-soft-hover',
		subtle:
			'ms-border-transparent ms-bg-danger-soft ms-text-danger-ink interactive:hover:ms-bg-danger-soft-hover interactive:active:ms-bg-danger-soft-active',
		pressedSolid:
			'ms-border-transparent ms-bg-danger-active ms-text-on-danger ms-ring-focus-width ms-ring-inset ms-ring-on-danger',
		focusOutline: 'focus-visible:ms-outline-focus',
	},
	success: {
		solid:
			'ms-border-transparent ms-bg-success ms-text-on-success interactive:hover:ms-bg-success-hover interactive:active:ms-bg-success-active',
		outline:
			'ms-border-success-border ms-bg-transparent ms-text-success-ink interactive:hover:ms-bg-success-soft interactive:active:ms-bg-success-soft-hover',
		ghost:
			'ms-border-transparent ms-bg-transparent ms-text-success-ink interactive:hover:ms-bg-success-soft interactive:active:ms-bg-success-soft-hover',
		subtle:
			'ms-border-transparent ms-bg-success-soft ms-text-success-ink interactive:hover:ms-bg-success-soft-hover interactive:active:ms-bg-success-soft-active',
		pressedSolid:
			'ms-border-transparent ms-bg-success-active ms-text-on-success ms-ring-focus-width ms-ring-inset ms-ring-on-success',
		focusOutline: 'focus-visible:ms-outline-focus',
	},
	warning: {
		solid:
			'ms-border-transparent ms-bg-warning ms-text-on-warning interactive:hover:ms-bg-warning-hover interactive:active:ms-bg-warning-active',
		outline:
			'ms-border-warning-border ms-bg-transparent ms-text-warning-ink interactive:hover:ms-bg-warning-soft interactive:active:ms-bg-warning-soft-hover',
		ghost:
			'ms-border-transparent ms-bg-transparent ms-text-warning-ink interactive:hover:ms-bg-warning-soft interactive:active:ms-bg-warning-soft-hover',
		subtle:
			'ms-border-transparent ms-bg-warning-soft ms-text-warning-ink interactive:hover:ms-bg-warning-soft-hover interactive:active:ms-bg-warning-soft-active',
		pressedSolid:
			'ms-border-transparent ms-bg-warning-active ms-text-on-warning ms-ring-focus-width ms-ring-inset ms-ring-on-warning',
		focusOutline: 'focus-visible:ms-outline-focus',
	},
	info: {
		solid:
			'ms-border-transparent ms-bg-info ms-text-on-info interactive:hover:ms-bg-info-hover interactive:active:ms-bg-info-active',
		outline:
			'ms-border-info-border ms-bg-transparent ms-text-info-ink interactive:hover:ms-bg-info-soft interactive:active:ms-bg-info-soft-hover',
		ghost:
			'ms-border-transparent ms-bg-transparent ms-text-info-ink interactive:hover:ms-bg-info-soft interactive:active:ms-bg-info-soft-hover',
		subtle:
			'ms-border-transparent ms-bg-info-soft ms-text-info-ink interactive:hover:ms-bg-info-soft-hover interactive:active:ms-bg-info-soft-active',
		pressedSolid:
			'ms-border-transparent ms-bg-info-active ms-text-on-info ms-ring-focus-width ms-ring-inset ms-ring-on-info',
		focusOutline: 'focus-visible:ms-outline-focus',
	},
};

/** Kept even when `unstyled`: without these, icon slots and disabled state stop working. */
export const BUTTON_LAYOUT_CLASSES =
	'ms-inline-flex ms-items-center ms-justify-center disabled:ms-opacity-disabled disabled:ms-cursor-not-allowed aria-disabled:ms-opacity-disabled aria-disabled:ms-cursor-not-allowed';

/** Visual chrome, dropped entirely when `unstyled`. */
export const BUTTON_INTERACTIVE_CLASSES = `ms-cursor-pointer ms-transition-[color,background-color,border-color,transform] ms-duration-normal interactive:active:ms-duration-instant ms-button-press ${BUTTON_FOCUS_OUTLINE}`;

/**
 * Colour classes of a button. A pressed button of any variant takes the dark
 * `pressedSolid` fill with an inset ring, a cue that survives without colour
 * perception.
 */
export function getButtonToneClasses(
	color: ButtonColor,
	variant: ButtonVariant,
	isPressed: boolean
): string {
	const tokens = BUTTON_COLOR_TOKENS[color];
	return isPressed ? tokens.pressedSolid : tokens[variant];
}
