import clsx from 'clsx';
import type { ReactNode } from 'react';

import { useKeyboardScrollable } from '#hooks/use_keyboard_scrollable/use_keyboard_scrollable';

type ScrollRegionProps = {
	/** Names the region once it is a tab stop. */
	label: string;
	children: ReactNode;
};

/** A box that scrolls sideways on its own and, when it overflows, takes the keyboard focus so that it can be scrolled without a mouse. */
export function ScrollRegion({ label, children }: Readonly<ScrollRegionProps>) {
	const { scrollableProps, focusClassName } = useKeyboardScrollable({ label });

	return (
		<div
			{...scrollableProps}
			className={clsx('theme-ref-scroll', focusClassName)}
		>
			{children}
		</div>
	);
}
