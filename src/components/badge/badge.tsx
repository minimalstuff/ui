import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { type BadgeDefaults } from '#components/badge/badge_defaults';
import {
	BADGE_SHAPE_CLASSES,
	BADGE_TONE_CLASSES,
} from '#components/badge/badge_styles';
import { getRadiusClass } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { ButtonColor as BadgeColor } from '#components/shared/button_styles';
export type {
	BadgeDefaults,
	BadgeShape,
	BadgeVariant,
} from '#components/badge/badge_defaults';

export type BadgeSize = ControlSize;

export interface BadgeProps
	extends Omit<ComponentPropsWithRef<'span'>, 'color'>, BadgeDefaults {
	/** The label, or the count. */
	children: ReactNode;
}

/**
 * A short label, or with `shape="count"` a counter. A number alone says
 * nothing: give its context in the text around it, or in the `aria-label` of
 * the control that carries it. `--ms-badge-bg`, `--ms-badge-color` and
 * `--ms-badge-border-color` win over `color` and `variant`.
 */
export function Badge(badgeProps: Readonly<BadgeProps>) {
	const {
		children,
		color = 'primary',
		variant = 'subtle',
		size = 'sm',
		shape = 'label',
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
					getRadiusClass(radius, shape === 'count' ? 'pill' : 'tag'),
					BADGE_SHAPE_CLASSES[shape][size],
					BADGE_TONE_CLASSES[color][variant],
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
