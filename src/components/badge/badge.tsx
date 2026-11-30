import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import {
	BUTTON_COLOR_TOKENS,
	type ButtonColor,
} from '#components/shared/button_styles';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

export type { ButtonColor as BadgeColor } from '#components/shared/button_styles';

export type BadgeVariant = 'solid' | 'outline' | 'subtle';
export type BadgeSize = ControlSize;

const SIZE_CLASSES: Record<BadgeSize, string> = {
	xs: 'ms-px-1.5 ms-py-0.5 ms-text-xs',
	sm: 'ms-px-2.5 ms-py-1 ms-text-sm',
	md: 'ms-px-3 ms-py-1 ms-text-base',
	lg: 'ms-px-3.5 ms-py-1.5 ms-text-lg',
};

export interface BadgeProps extends ComponentPropsWithRef<'span'> {
	children: ReactNode;
	color?: ButtonColor;
	variant?: BadgeVariant;
	size?: BadgeSize;
	/** Corner radius. Absent, it reads the `tag` family (`--ms-radius-tag`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/**
	 * Strips the library's styling and keeps only `inline-flex items-center`.
	 * `color`, `variant`, `size` and `radius` then have no effect.
	 */
	unstyled?: boolean;
}

export const Badge = ({
	children,
	color = 'primary',
	variant = 'subtle',
	size = 'sm',
	radius,
	unstyled = false,
	className,
	...props
}: Readonly<BadgeProps>) => (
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
	>
		{children}
	</span>
);
