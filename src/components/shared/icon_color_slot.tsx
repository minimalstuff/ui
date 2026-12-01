import clsx from 'clsx';
import type { ReactNode } from 'react';

import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';

type IconColorSlotProps = {
	/** Library colour utility, for example `ms-text-ink-subtle`. */
	colorClassName?: string;
	/** The slot of the wrapper, when its owner names it. */
	slot?: UISlotName;
	children: ReactNode;
};

/**
 * Gives an icon its colour without putting the colour class on the icon. An
 * icon class of the app's own UnoCSS icon preset sets `color: inherit`, which
 * beats any colour class of the library on the same element; on the icon's
 * parent the library colour holds, the icon inherits it, and a colour utility
 * the app puts on its icon class still wins. `display: contents` keeps the
 * wrapper out of the layout.
 */
export const IconColorSlot = ({
	colorClassName,
	slot,
	children,
}: Readonly<IconColorSlotProps>) => (
	<span
		className={clsx('ms-contents', colorClassName)}
		{...(slot && slotAttribute(slot))}
	>
		{children}
	</span>
);
