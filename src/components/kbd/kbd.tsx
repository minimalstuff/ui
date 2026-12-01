import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { getRadiusClass, type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';

export type KbdSize = ControlSize;

const SIZE_CLASSES: Record<KbdSize, string> = {
	xs: 'ms-px-1.5 ms-py-0.5',
	sm: 'ms-px-2 ms-py-0.5',
	md: 'ms-px-2.5 ms-py-1',
	lg: 'ms-px-3 ms-py-1',
};

const UNSTYLED_TEXT_CLASSES: Record<KbdSize, string> = {
	xs: 'ms-text-xs',
	sm: 'ms-text-xs',
	md: 'ms-text-sm',
	lg: 'ms-text-base',
};

const TEXT_CLASSES: Record<KbdSize, string> = {
	xs: 'ms-kbd-text-xs ms-[line-height:var(--ms-line-height-xs)]',
	sm: 'ms-kbd-text-xs ms-[line-height:var(--ms-line-height-xs)]',
	md: 'ms-kbd-text-sm ms-[line-height:var(--ms-line-height-sm)]',
	lg: 'ms-kbd-text-base ms-[line-height:var(--ms-line-height-base)]',
};

export interface KbdProps extends Omit<
	ComponentPropsWithRef<'kbd'>,
	'children'
> {
	children: ReactNode;
	size?: KbdSize;
	/** Corner radius. Absent, it reads `--ms-kbd-radius`, which falls back to the `selector` family (`--ms-radius-selector`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	/** Strips the surface, border, text colour, weight, case and radius; the size (padding and text size) and the monospace font of the reset stay. */
	unstyled?: boolean;
}

/**
 * A keyboard key. It forwards the native attributes of `<kbd>`, such as
 * `aria-hidden` for a hint a screen reader already announces another way.
 * The styled key reads the `--ms-kbd-*` hooks.
 */
export const Kbd = ({
	children,
	size = 'sm',
	radius,
	unstyled = false,
	className,
	...nativeProps
}: Readonly<KbdProps>) => (
	<kbd
		{...nativeProps}
		className={clsx(
			'ms-inline-flex ms-items-center',
			SIZE_CLASSES[size],
			unstyled ? UNSTYLED_TEXT_CLASSES[size] : TEXT_CLASSES[size],
			!unstyled && [
				'ms-scheme ms-kbd',
				radius === undefined
					? 'ms-kbd-radius'
					: getRadiusClass(radius, 'selector'),
			],
			className
		)}
	>
		{children}
	</kbd>
);
