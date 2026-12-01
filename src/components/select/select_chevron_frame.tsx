import type { ReactNode } from 'react';

import { slotAttribute } from '#components/shared/ui_slot';

type SelectChevronFrameProps = {
	/** The native `select`, which must carry the `ms-peer` class. */
	children: ReactNode;
};

/**
 * @internal row of a styled `Select`: the native `select`, then its chevron
 * pulled back over the select's own end edge (a negative inline margin, so it
 * follows the select when a consumer narrows it, and flips in a right-to-left
 * page). The chevron is a mask on the text colour, hidden from assistive
 * technology, and lets every click through to the select.
 */
export const SelectChevronFrame = ({
	children,
}: Readonly<SelectChevronFrameProps>) => (
	<div className="ms-flex ms-items-center">
		{children}
		<span
			aria-hidden="true"
			className="ms-icon-select-chevron ms-h-4 ms-w-4 ms-shrink-0 -ms-ms-6 ms-pointer-events-none ms-text-ink-subtle peer-disabled:ms-opacity-disabled"
			{...slotAttribute('select-chevron')}
		/>
	</div>
);
