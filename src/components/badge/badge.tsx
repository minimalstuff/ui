import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { type BadgeDefaults } from '#components/badge/badge_defaults';
import { BUTTON_COLOR_TOKENS } from '#components/shared/button_styles';
import { getRadiusClass } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { ButtonColor as BadgeColor } from '#components/shared/button_styles';
export type {
	BadgeDefaults,
	BadgeVariant,
} from '#components/badge/badge_defaults';

export type BadgeSize = ControlSize;

const SIZE_CLASSES: Record<BadgeSize, string> = {
	xs: 'ms-px-1.5 ms-py-0.5 ms-text-xs',
	sm: 'ms-px-2.5 ms-py-1 ms-text-sm',
	md: 'ms-px-3 ms-py-1 ms-text-base',
	lg: 'ms-px-3.5 ms-py-1.5 ms-text-lg',
};

export interface BadgeProps
	extends Omit<ComponentPropsWithRef<'span'>, 'color'>, BadgeDefaults {
	children: ReactNode;
}

export function Badge(badgeProps: Readonly<BadgeProps>) {
	const {
		children,
		color = 'primary',
		variant = 'subtle',
		size = 'sm',
		radius,
		unstyled = false,
		className,
		...props
	} = useComponentDefaults('Badge', badgeProps);

	return (
		<span
			className={clsx(
				'ms-inline-flex ms-items-center',
				!unstyled && [
					'ms-scheme ms-font-base ms-gap-1 ms-border',
					getRadiusClass(radius, 'tag'),
					SIZE_CLASSES[size],
					BUTTON_COLOR_TOKENS[color][variant],
				],
				className
			)}
			{...props}
			{...slotAttribute('badge')}
		>
			{children}
		</span>
	);
}
