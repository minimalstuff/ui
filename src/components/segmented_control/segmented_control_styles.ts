import clsx from 'clsx';

import { CONTROL_MIN_HEIGHT } from '#components/shared/control_min_size';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';
import { CONTROL_BG } from '#components/shared/surface_tokens';

const SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-px-2 ms-py-1.5 ms-text-xs',
	sm: 'ms-px-3 ms-py-1.5 ms-text-sm',
	md: 'ms-px-4 ms-py-2.5 ms-text-sm',
	lg: 'ms-px-5 ms-py-3 ms-text-base',
};

export const SEGMENTED_ICON_SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-icon-size-3.5',
	sm: 'ms-icon-size-4',
	md: 'ms-icon-size-4',
	lg: 'ms-icon-size-5',
};

const OPTION_FOCUS_OUTLINE =
	'has-[:focus-visible]:ms-outline-focus-width has-[:focus-visible]:ms-outline-offset-focus-width has-[:focus-visible]:ms-outline-focus';

export function segmentedTrackClasses(
	radius: Radius | undefined,
	fullWidth: boolean,
	unstyled: boolean
): string {
	return clsx(
		'ms-relative ms-z-0',
		fullWidth ? 'ms-flex' : 'ms-inline-flex',
		!unstyled && [
			'ms-flex-wrap ms-gap-1 ms-bg-neutral-soft ms-p-1',
			getRadiusClass(radius, 'tag'),
		]
	);
}

type SegmentedOptionClassesParams = {
	isSelected: boolean;
	isDisabled: boolean;
	size: ControlSize;
	radius: Radius | undefined;
	fullWidth: boolean;
	unstyled: boolean;
};

export function segmentedOptionClasses(
	params: Readonly<SegmentedOptionClassesParams>
): string {
	const { isSelected, isDisabled, size, radius, fullWidth, unstyled } = params;

	return clsx(
		'ms-relative ms-inline-flex ms-items-center ms-justify-center',
		fullWidth && 'ms-flex-1',
		isDisabled
			? 'ms-cursor-not-allowed ms-opacity-disabled'
			: 'ms-cursor-pointer',
		OPTION_FOCUS_OUTLINE,
		!unstyled && [
			'ms-gap-2 ms-font-medium ms-transition-colors ms-duration-normal',
			SIZE_CLASSES[size],
			CONTROL_MIN_HEIGHT,
			getRadiusClass(radius, 'tag'),
			isSelected ? 'ms-text-ink' : 'ms-text-ink-subtle',
			!isSelected && !isDisabled && 'hover:ms-text-ink',
		]
	);
}

/** The negative `z-index` keeps the sliding indicator under every label, not only under the selected one. */
export function segmentedIndicatorClasses(radius: Radius | undefined): string {
	return clsx(
		`ms-pointer-events-none ms-absolute ms-inset-0 -ms-z-[1] ms-border ms-border-border ${CONTROL_BG}`,
		getRadiusClass(radius, 'tag')
	);
}
