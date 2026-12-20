import clsx from 'clsx';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { type KbdDefaults } from '#components/kbd/kbd_defaults';
import { getRadiusClass } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type KbdSize = ControlSize;

export type { KbdDefaults } from '#components/kbd/kbd_defaults';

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

export interface KbdProps
	extends Omit<ComponentPropsWithRef<'kbd'>, 'children'>, KbdDefaults {
	/** The key, as it is written on the keycap. */
	children: ReactNode;
}

/**
 * A keyboard key. It forwards the native attributes of `<kbd>`, such as
 * `aria-hidden` for a hint a screen reader already announces another way.
 * The styled key reads the `--ms-kbd-*` hooks.
 */
export function Kbd(kbdProps: Readonly<KbdProps>) {
	const {
		children,
		size = 'sm',
		radius,
		unstyled = false,
		className,
		...nativeProps
	} = useComponentDefaults('Kbd', kbdProps);

	return (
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
			{...slotAttribute('kbd')}
		>
			{children}
		</kbd>
	);
}
