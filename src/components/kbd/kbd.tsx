import clsx from 'clsx';
import type { ReactNode } from 'react';

import { RADIUS_CLASSES, type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

export type KbdSize = ControlSize;

const SIZE_CLASSES: Record<KbdSize, string> = {
	xs: 'ms-px-1.5 ms-py-0.5 ms-text-xs',
	sm: 'ms-px-2 ms-py-0.5 ms-text-xs',
	md: 'ms-px-2.5 ms-py-1 ms-text-sm',
	lg: 'ms-px-3 ms-py-1 ms-text-base',
};

export interface KbdProps {
	children: ReactNode;
	size?: KbdSize;
	radius?: Radius;
	unstyled?: boolean;
	className?: string;
}

export const Kbd = ({
	children,
	size = 'sm',
	radius = 'sm',
	unstyled = false,
	className,
}: Readonly<KbdProps>) => (
	<kbd
		className={clsx(
			'ms-inline-flex ms-items-center',
			SIZE_CLASSES[size],
			!unstyled && [
				'ms-scheme ms-border ms-font-semibold ms-uppercase',
				'ms-text-ink-muted',
				'ms-bg-neutral-soft',
				'ms-border-border',
				RADIUS_CLASSES[radius],
			],
			className
		)}
	>
		{children}
	</kbd>
);
