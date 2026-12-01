import clsx from 'clsx';
import { type ReactNode } from 'react';

import {
	getModalSlotName,
	type ModalSlotPrefix,
} from '#components/modal/modal_slot_prefix';
import { DIALOG_FOOTER } from '#components/shared/dialog_styles';
import { slotAttribute } from '#components/shared/ui_slot';

interface ModalFooterSlotProps {
	onSlotChange: (element: HTMLDivElement | null) => void;
	children?: ReactNode;
	unstyled?: boolean;
	/** The dialog the footer is a part of, which names its slot. Without it the footer has none. */
	slotPrefix?: ModalSlotPrefix;
	className?: string;
}

/** @internal the pinned footer element shared by `Modal` and `Drawer`, which `<ModalFooter>` portals into — not part of the public API. */
export function ModalFooterSlot({
	onSlotChange,
	children,
	unstyled = false,
	slotPrefix,
	className,
}: Readonly<ModalFooterSlotProps>) {
	return (
		<div
			ref={onSlotChange}
			className={clsx(
				'ms-flex ms-items-center ms-justify-end ms-flex-shrink-0 empty:ms-hidden',
				!unstyled && ['ms-gap-3', DIALOG_FOOTER],
				className
			)}
			{...(slotPrefix && slotAttribute(getModalSlotName(slotPrefix, 'footer')))}
		>
			{children}
		</div>
	);
}
