import {
	type ButtonColor,
	type ButtonVariant,
} from '#components/shared/button_styles';

/** Raises the focused half so its focus ring is not covered by its sibling. */
export const SPLIT_HALF_FOCUS_CLASSES = 'ms-relative focus-visible:ms-z-10';

/**
 * The join overrides are `!important`: each competes with a `Button` class
 * (`rounded-*`, `border`, `border-<colour>`) at equal specificity. An app that
 * loads its own utilities after `style.css` and also uses `rounded-md` would
 * otherwise win by source order and round the joined corners.
 * `border-l` is not overridden: it only restates the 1px width `Button` already sets.
 */
export const MAIN_HALF_CLASSES = '!ms-rounded-r-none';

const TRIGGER_HALF_CLASSES = '!ms-rounded-l-none ms-border-l';

/** The divider of a ghost or subtle half: the text colour at `--ms-split-button-quiet-divider-opacity`, 25 % by default. */
const QUIET_DIVIDER_CLASS =
	'!ms-[border-left-color:color-mix(in_oklab,currentColor_var(--ms-split-button-quiet-divider-opacity,25%),transparent)]';

/** Outline halves already draw a border, so the main button's right border is the divider. */
const TRIGGER_DIVIDER_CLASSES: Record<ButtonVariant, string> = {
	solid:
		'!ms-[border-left-color:color-mix(in_oklab,var(--ms-color-on-primary)_var(--ms-divider-opacity),transparent)]',
	outline: '!ms-border-l-0',
	ghost: QUIET_DIVIDER_CLASS,
	subtle: QUIET_DIVIDER_CLASS,
};

const NEUTRAL_SOLID_DIVIDER_CLASSES =
	'!ms-[border-left-color:color-mix(in_oklab,var(--ms-color-on-neutral)_var(--ms-divider-opacity),transparent)]';

export function getTriggerHalfClasses(
	variant: ButtonVariant,
	color: ButtonColor
): string[] {
	const divider =
		variant === 'solid' && color === 'neutral'
			? NEUTRAL_SOLID_DIVIDER_CLASSES
			: TRIGGER_DIVIDER_CLASSES[variant];
	return [TRIGGER_HALF_CLASSES, divider];
}
