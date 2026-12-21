import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { type ChipDefaults } from '#components/chip/chip_defaults';
import {
	CHIP_ICON_SIZE_CLASSES,
	chipBadgeClasses,
	chipClasses,
} from '#components/chip/chip_styles';
import { DecorativeIcon } from '#components/shared/decorative_icon';
import type { IconValue } from '#components/shared/icon_value';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { ChipDefaults } from '#components/chip/chip_defaults';

export interface ChipProps
	extends
		Omit<ComponentPropsWithRef<'button'>, 'type' | 'aria-pressed'>,
		ChipDefaults {
	/** Whether the chip is on, exposed as `aria-pressed`. A pressed chip shows a checkmark. */
	pressed: boolean;
	/** A decorative icon after the checkmark: an icon class (for example `i-mdi-home`) or an element such as an `<svg>`. */
	icon?: IconValue;
	/** A count or short mark at the end; it is part of the accessible name. */
	badge?: ReactNode;
}

function hasContent(node: ReactNode): boolean {
	return node !== undefined && node !== null && typeof node !== 'boolean';
}

/**
 * A filter chip: a toggle button. It has no group component: wrap related chips
 * in a `<fieldset>` with a `<legend>`.
 */
export function Chip(chipProps: Readonly<ChipProps>) {
	const {
		pressed,
		icon,
		badge,
		size = 'sm',
		radius,
		unstyled = false,
		className,
		children,
		...nativeProps
	} = useComponentDefaults('Chip', chipProps);
	const iconSizeClassName = CHIP_ICON_SIZE_CLASSES[size];

	return (
		<button
			{...nativeProps}
			type="button"
			aria-pressed={pressed}
			className={chipClasses({
				isPressed: pressed,
				size,
				radius,
				unstyled,
				className,
			})}
			{...slotAttribute('chip')}
		>
			{pressed && (
				<span
					aria-hidden="true"
					className={clsx('ms-icon-check ms-shrink-0', iconSizeClassName)}
					{...slotAttribute('chip-check')}
				/>
			)}
			{icon && (
				<DecorativeIcon
					icon={icon}
					className={clsx('ms-shrink-0', iconSizeClassName)}
					slot="chip-icon"
				/>
			)}
			{children}
			{hasContent(badge) && (
				<>
					{' '}
					<span
						className={chipBadgeClasses(pressed, unstyled)}
						{...slotAttribute('chip-badge')}
					>
						{badge}
					</span>
				</>
			)}
		</button>
	);
}
