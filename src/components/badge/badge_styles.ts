import {
	type BadgeShape,
	type BadgeVariant,
} from '#components/badge/badge_defaults';
import { type ButtonColor } from '#components/shared/button_styles';
import { type ControlSize } from '#components/shared/sizes';

const LABEL_SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-px-1.5 ms-py-0.5 ms-text-xs',
	sm: 'ms-px-2.5 ms-py-1 ms-text-sm',
	md: 'ms-px-3 ms-py-1 ms-text-base',
	lg: 'ms-px-3.5 ms-py-1.5 ms-text-lg',
};

const COUNT_TYPOGRAPHY_CLASSES =
	'ms-justify-center ms-[font-variant-numeric:tabular-nums] ms-font-semibold';

/** A fixed height with an equal minimum width: one digit makes a circle, more digits a pill. */
const COUNT_SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-h-4 ms-min-w-4 ms-px-0.5 ms-text-xs',
	sm: 'ms-h-5 ms-min-w-5 ms-px-1.5 ms-text-xs',
	md: 'ms-h-6 ms-min-w-6 ms-px-1.5 ms-text-sm',
	lg: 'ms-h-7 ms-min-w-7 ms-px-1.5 ms-text-base',
};

export const BADGE_SHAPE_CLASSES: Record<
	BadgeShape,
	Record<ControlSize, string>
> = {
	label: LABEL_SIZE_CLASSES,
	count: {
		xs: `${COUNT_TYPOGRAPHY_CLASSES} ${COUNT_SIZE_CLASSES.xs}`,
		sm: `${COUNT_TYPOGRAPHY_CLASSES} ${COUNT_SIZE_CLASSES.sm}`,
		md: `${COUNT_TYPOGRAPHY_CLASSES} ${COUNT_SIZE_CLASSES.md}`,
		lg: `${COUNT_TYPOGRAPHY_CLASSES} ${COUNT_SIZE_CLASSES.lg}`,
	},
};

/**
 * Background, text and outline of a badge. Each rule reads the `--ms-badge-*`
 * hooks first and falls back to the tokens of its colour and variant.
 */
export const BADGE_TONE_CLASSES: Record<
	ButtonColor,
	Record<BadgeVariant, string>
> = {
	primary: {
		solid: 'ms-badge-solid-primary',
		outline: 'ms-badge-outline-primary',
		subtle: 'ms-badge-subtle-primary',
	},
	neutral: {
		solid: 'ms-badge-solid-neutral',
		outline: 'ms-badge-outline-neutral',
		subtle: 'ms-badge-subtle-neutral',
	},
	danger: {
		solid: 'ms-badge-solid-danger',
		outline: 'ms-badge-outline-danger',
		subtle: 'ms-badge-subtle-danger',
	},
	success: {
		solid: 'ms-badge-solid-success',
		outline: 'ms-badge-outline-success',
		subtle: 'ms-badge-subtle-success',
	},
	warning: {
		solid: 'ms-badge-solid-warning',
		outline: 'ms-badge-outline-warning',
		subtle: 'ms-badge-subtle-warning',
	},
	info: {
		solid: 'ms-badge-solid-info',
		outline: 'ms-badge-outline-info',
		subtle: 'ms-badge-subtle-info',
	},
};
