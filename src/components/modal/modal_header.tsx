import clsx from 'clsx';
import { type ReactNode } from 'react';

import { IconButtonBase } from '#components/icon_button/icon_button_base';
import {
	getModalSlotName,
	type ModalSlotPrefix,
} from '#components/modal/modal_slot_prefix';
import { DIALOG_HEADER_PADDING } from '#components/shared/dialog_styles';
import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';
import { useLabels } from '#components/ui_provider/use_labels';

interface ModalHeaderProps {
	titleId: string;
	title: ReactNode;
	onDismiss: () => void;
	dismissible: boolean;
	closeLabel?: string;
	unstyled?: boolean;
	/** Rendered right before the close button, in the same group. */
	actions?: ReactNode;
	/** The dialog the header is a part of, which names its slots. Without it the header has none. */
	slotPrefix?: ModalSlotPrefix;
	/** The slot of the wrapper around `actions` and the close button, for the dialogs that have actions. */
	actionsSlot?: UISlotName;
	className?: string;
	closeButtonClassName?: string;
}

/** @internal the title row (heading, optional actions and close button) shared by `Modal`, `Drawer` and `BottomSheet` — not part of the public API. */
export function ModalHeader({
	titleId,
	title,
	onDismiss,
	dismissible,
	closeLabel,
	unstyled = false,
	actions,
	slotPrefix,
	actionsSlot,
	className,
	closeButtonClassName,
}: Readonly<ModalHeaderProps>) {
	const labels = useLabels();
	const closeAriaLabel = closeLabel ?? labels.close;
	const closeSlotName = slotPrefix && getModalSlotName(slotPrefix, 'close');
	const handleCloseClick = () => onDismiss();

	const closeButton = (
		<>
			{dismissible && unstyled && (
				<IconButtonBase
					icon="ms-icon-close"
					onClick={handleCloseClick}
					aria-label={closeAriaLabel}
					className={clsx('ms-min-h-6 ms-min-w-6', closeButtonClassName)}
					slotName={closeSlotName}
					unstyled
				/>
			)}
			{dismissible && !unstyled && (
				<IconButtonBase
					icon="ms-icon-close"
					onClick={handleCloseClick}
					aria-label={closeAriaLabel}
					variant="subtle"
					size="sm"
					radius="full"
					className={clsx('-ms-mr-1', closeButtonClassName)}
					slotName={closeSlotName}
				/>
			)}
		</>
	);

	return (
		<div
			className={clsx(
				'ms-flex ms-items-center ms-justify-between ms-flex-shrink-0',
				!unstyled && ['ms-gap-4', DIALOG_HEADER_PADDING],
				className
			)}
			{...(slotPrefix && slotAttribute(getModalSlotName(slotPrefix, 'header')))}
		>
			<h2
				id={titleId}
				className={clsx(
					!unstyled &&
						'ms-text-heading ms-font-heading ms-tracking-heading ms-text-ink'
				)}
				{...(slotPrefix &&
					slotAttribute(getModalSlotName(slotPrefix, 'title')))}
			>
				{title}
			</h2>
			{actions ? (
				<div
					className={clsx('ms-flex ms-items-center', !unstyled && 'ms-gap-1')}
					{...(actionsSlot && slotAttribute(actionsSlot))}
				>
					{actions}
					{closeButton}
				</div>
			) : (
				closeButton
			)}
		</div>
	);
}
