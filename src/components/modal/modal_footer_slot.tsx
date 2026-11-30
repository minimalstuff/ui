import clsx from 'clsx';
import { type ReactNode } from 'react';

import { OVERLAY_BORDER } from '#components/shared/surface_tokens';

interface ModalFooterSlotProps {
	onSlotChange: (element: HTMLDivElement | null) => void;
	children?: ReactNode;
	unstyled?: boolean;
}

/** @internal the pinned footer element shared by `Modal` and `Drawer`, which `<ModalFooter>` portals into — not part of the public API. */
export function ModalFooterSlot({
	onSlotChange,
	children,
	unstyled = false,
}: Readonly<ModalFooterSlotProps>) {
	return (
		<div
			ref={onSlotChange}
			className={clsx(
				'ms-flex ms-items-center ms-justify-end ms-flex-shrink-0 empty:ms-hidden',
				!unstyled && ['ms-gap-3 ms-px-6 ms-py-4 ms-border-t', OVERLAY_BORDER]
			)}
		>
			{children}
		</div>
	);
}
