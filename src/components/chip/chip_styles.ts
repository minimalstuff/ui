import clsx from 'clsx';

import {
	BUTTON_COLOR_TOKENS,
	BUTTON_INTERACTIVE_CLASSES,
	BUTTON_LAYOUT_CLASSES,
} from '#components/shared/button_styles';
import { CONTROL_MIN_HEIGHT } from '#components/shared/control_min_size';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';
import { CONTROL_BORDER } from '#components/shared/surface_tokens';

const SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-px-2 ms-py-1 ms-text-xs',
	sm: 'ms-px-3 ms-py-1 ms-text-sm',
	md: 'ms-px-3.5 ms-py-2 ms-text-sm',
	lg: 'ms-px-4 ms-py-2.5 ms-text-base',
};

export const CHIP_ICON_SIZE_CLASSES: Record<ControlSize, string> = {
	xs: 'ms-icon-size-3.5',
	sm: 'ms-icon-size-4',
	md: 'ms-icon-size-4',
	lg: 'ms-icon-size-5',
};

const RELEASED_CLASSES = `${CONTROL_BORDER} ms-bg-transparent ms-text-ink-subtle interactive:hover:ms-bg-neutral-soft interactive:hover:ms-text-ink`;
const PRESSED_CLASSES = 'ms-border-selected ms-bg-selected-soft ms-text-ink';

type ChipClassesParams = {
	isPressed: boolean;
	size: ControlSize;
	radius: Radius | undefined;
	unstyled: boolean;
	className?: string;
};

export function chipClasses(params: Readonly<ChipClassesParams>): string {
	const { isPressed, size, radius, unstyled, className } = params;

	return clsx(
		BUTTON_LAYOUT_CLASSES,
		'ms-gap-1.5',
		!unstyled && [
			'ms-scheme ms-font-base ms-border ms-font-medium',
			BUTTON_INTERACTIVE_CLASSES,
			BUTTON_COLOR_TOKENS.primary.focusOutline,
			SIZE_CLASSES[size],
			CONTROL_MIN_HEIGHT,
			getRadiusClass(radius, 'tag'),
			isPressed ? PRESSED_CLASSES : RELEASED_CLASSES,
		],
		className
	);
}

export function chipBadgeClasses(
	isPressed: boolean,
	unstyled: boolean
): string {
	return clsx(
		!unstyled && [
			'ms-font-semibold ms-[font-variant-numeric:tabular-nums]',
			isPressed && 'ms-text-selected-ink',
		]
	);
}
