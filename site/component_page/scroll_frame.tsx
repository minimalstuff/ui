import type { ReactNode } from 'react';

type ScrollFrameProps = {
	/** Names the frame for screen readers. */
	label: string;
	className: string;
	children: ReactNode;
};

/** A frame that scrolls sideways, always a tab stop so the keyboard can reach it. */
export const ScrollFrame = ({
	label,
	className,
	children,
}: Readonly<ScrollFrameProps>) => (
	<section
		aria-label={label}
		// oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a frame that scrolls must be reachable with the keyboard
		tabIndex={0}
		className={className}
	>
		{children}
	</section>
);
