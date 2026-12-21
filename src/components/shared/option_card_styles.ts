import clsx from 'clsx';

import { FIELD_ERROR_BORDER } from '#components/shared/field_styles';
import {
	CONTROL_FOCUS_RING,
	CONTROL_FOCUS_RING_COLOR,
	CONTROL_FOCUS_RING_ERROR_COLOR,
} from '#components/shared/focus_styles';
import type { IconValue } from '#components/shared/icon_value';
import {
	getRadiusClass,
	type Radius,
	type RadiusFamily,
} from '#components/shared/radius';
import {
	CONTROL_BORDER,
	SURFACE_BORDER,
} from '#components/shared/surface_tokens';

/** One choice in a `RadioOptions` or `CheckboxOptions` list. */
export interface ChoiceOption {
	value: string;
	label: string;
	/**
	 * Accessible name of the option when `label` is an abbreviation (`'Lu'` for `'Lundi'`). Must start with the visible `label` so voice-control users can say what they see (WCAG 2.5.3).
	 */
	accessibleLabel?: string;
	description?: string;
	/** A decorative icon before the label: an icon class (for example `i-mdi-home`) or an element such as an `<svg>`. */
	icon?: IconValue;
	disabled?: boolean;
	/** BCP 47 language of `label` and `description`, set as their `lang` attribute when it differs from the page's. */
	lang?: string;
}

/**
 * Card chrome shared by every option-card row (`RadioOptions`,
 * `CheckboxOptions`, and `Checkbox`'s `card` variant). Layout concerns that
 * depend on where the card sits (e.g. `orientation === 'horizontal' &&
 * 'flex-1'`) are left to the caller.
 */
export function optionCardClasses(options: {
	isSelected: boolean;
	isError: boolean;
	isDisabled: boolean;
	radius: Radius | undefined;
	radiusFamily: RadiusFamily;
	unstyled: boolean;
}): string {
	const { isSelected, isError, isDisabled, radius, radiusFamily, unstyled } =
		options;

	return clsx(
		'ms-relative ms-flex ms-items-start ms-gap-3 ms-transition-colors ms-duration-fast',
		CONTROL_FOCUS_RING,
		isError ? CONTROL_FOCUS_RING_ERROR_COLOR : CONTROL_FOCUS_RING_COLOR,
		!unstyled && [
			getRadiusClass(radius, radiusFamily),
			'ms-border ms-px-3 ms-py-2.5',
			isSelected
				? isError
					? clsx(FIELD_ERROR_BORDER, 'ms-bg-danger-soft')
					: 'ms-border-selected ms-bg-selected-soft'
				: isError
					? 'ms-border-danger-border ms-bg-surface'
					: clsx(
							SURFACE_BORDER,
							'ms-bg-neutral-soft hover:ms-border-border-strong hover:ms-bg-surface'
						),
		],
		isDisabled
			? 'ms-cursor-not-allowed ms-opacity-disabled'
			: 'ms-cursor-pointer'
	);
}

/** Border/color logic for an option's selection indicator. The caller adds the shape classes (e.g. `rounded-full border-2` vs `rounded-sm border-2`). */
export function optionIndicatorBorderClasses(options: {
	isSelected: boolean;
	isError: boolean;
}): string {
	const { isSelected, isError } = options;

	if (isSelected) {
		return isError ? FIELD_ERROR_BORDER : 'ms-border-selected';
	}
	return isError ? 'ms-border-danger-ink' : CONTROL_BORDER;
}
