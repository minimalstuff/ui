import clsx from 'clsx';
import { useId, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';

import type { DrawerProps } from '#components/drawer/drawer';
import {
	BORDER_CLASSES,
	INNER_EDGE_RADIUS_CLASSES,
	OFFSCREEN_CLASSES,
	SAFE_AREA_CLASSES,
	SIDE_CLASSES,
} from '#components/drawer/drawer_styles';
import { DismissGuardContext } from '#components/modal/dismiss_guard_context';
import { ModalFooterSlot } from '#components/modal/modal_footer_slot';
import { ModalFooterSlotContext } from '#components/modal/modal_footer_slot_context';
import { ModalHeader } from '#components/modal/modal_header';
import {
	getModalSlotName,
	type ModalSlotPrefix,
} from '#components/modal/modal_slot_prefix';
import { useGuardedDismiss } from '#components/modal/use_guarded_dismiss';
import { useKeyboardScrollRegion } from '#components/modal/use_keyboard_scroll_region';
import { useModalDialog } from '#components/modal/use_modal_dialog';
import {
	DIALOG_BG,
	DIALOG_BORDER_COLOR,
	DIALOG_CONTENT,
} from '#components/shared/dialog_styles';
import { getMainElement } from '#components/shared/get_main_element';
import { PanelResizeHandle } from '#components/shared/panel_resize/panel_resize_handle';
import { usePanelResize } from '#components/shared/panel_resize/use_panel_resize';
import { THIN_SCROLLBAR_SCOPE } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { ToastAnnouncerSlot } from '#components/toast/toast_announcer_slot';
import { useDisableHotkeysWhileMounted } from '#hooks/use_disable_hotkeys_while_mounted/use_disable_hotkeys_while_mounted';
import { mergeRefs } from '#lib/merge_refs';

type DrawerDialogProps = Omit<DrawerProps, 'isOpen' | 'onClose' | 'size'> &
	Required<Pick<DrawerProps, 'side' | 'dismissible'>> & {
		/** Names the slots of the dialog, so a component built on it has its own. */
		slotPrefix: ModalSlotPrefix;
		/** Gives the width of the panel. */
		sizeClassName: string;
		/** Background of the panel, when it is not the one of the other dialogs. */
		backgroundClassName?: string;
		/** Id of the dialog panel, when a control outside it points at it. */
		panelId?: string;
		isEnded: boolean;
		/** Called once the exit transition has ended after `isEnded` turned `true`. */
		onExitComplete: () => void;
		onDismiss: () => void;
	};

/** @internal the modal side panel of `Drawer`, without the `UIProvider` defaults of its type, so `Sidebar` can open as one. */
export function DrawerDialog({
	slotPrefix,
	sizeClassName,
	backgroundClassName = DIALOG_BG,
	panelId: providedPanelId,
	isEnded,
	onExitComplete,
	onDismiss: onClose,
	title,
	children,
	footer,
	side,
	radius,
	className,
	panelClassName,
	backdropClassName,
	headerClassName,
	footerClassName,
	closeButtonClassName,
	unstyled = false,
	dismissible,
	closeLabel,
	initialFocusRef,
	returnFocusRef,
	width,
	onWidthChange,
	minWidth,
	maxWidth,
	resizeHandleClassName,
}: Readonly<DrawerDialogProps>) {
	useDisableHotkeysWhileMounted();
	const titleId = useId();
	const generatedPanelId = useId();
	const panelId = providedPanelId ?? generatedPanelId;
	const panelRef = useRef<HTMLDivElement>(null);
	const { dismiss, registry } = useGuardedDismiss({
		onDismiss: onClose,
		isEnded,
	});
	const {
		rootRef,
		dialogRef,
		contentRef,
		footerSlot,
		setFooterSlot,
		isVisible,
		handleBackdropClick,
		handleBackdropMouseDown,
	} = useModalDialog({
		isEnded,
		onExited: onExitComplete,
		onDismiss: dismiss,
		dismissible,
		initialFocusRef,
		returnFocusRef,
		initialFocusFallbackScope: 'content',
		getFocusFallback: getMainElement,
	});

	const {
		ref: scrollRegionRef,
		scrollableProps,
		focusClassName,
	} = useKeyboardScrollRegion({ labelledBy: titleId });
	const mergedContentRef = useMemo(
		() => mergeRefs(contentRef, scrollRegionRef),
		[contentRef, scrollRegionRef]
	);

	const { widthStyle, isNarrowViewport, handle } = usePanelResize({
		side,
		width,
		onWidthChange,
		minWidth,
		maxWidth,
		panelRef,
	});
	const mergedDialogRef = useMemo(
		() => mergeRefs(dialogRef, panelRef),
		[dialogRef]
	);

	return (
		<DismissGuardContext.Provider value={registry}>
			{createPortal(
				<div
					ref={rootRef}
					className={clsx(
						'ms-fixed ms-inset-0 ms-z-50',
						!unstyled && 'ms-transition-opacity ms-duration-normal ms-ease-out',
						isVisible ? 'ms-opacity-100' : 'ms-opacity-0'
					)}
					onClick={handleBackdropClick}
					onMouseDown={handleBackdropMouseDown}
					{...slotAttribute(getModalSlotName(slotPrefix))}
				>
					<div
						className={clsx(
							'ms-fixed ms-inset-0',
							!unstyled && 'ms-bg-backdrop ms-backdrop-overlay',
							backdropClassName
						)}
						aria-hidden="true"
						{...slotAttribute(getModalSlotName(slotPrefix, 'backdrop'))}
					/>
					<div
						ref={mergedDialogRef}
						id={panelId}
						// The phone layout takes the whole width, whatever was stored.
						style={isNarrowViewport ? undefined : widthStyle}
						role="dialog"
						aria-modal="true"
						aria-labelledby={titleId}
						tabIndex={-1}
						data-state={isVisible ? 'open' : 'closed'}
						inert={isEnded}
						className={clsx(
							'ms-fixed ms-inset-y-0 ms-h-full ms-flex ms-flex-col',
							// A resize handle hangs over the edge of the panel.
							handle ? 'ms-overflow-visible' : 'ms-overflow-hidden',
							SIDE_CLASSES[side],
							SAFE_AREA_CLASSES[side],
							sizeClassName,
							'focus:ms-outline-none',
							!unstyled && [
								'ms-scheme ms-font-base',
								backgroundClassName,
								DIALOG_BORDER_COLOR,
								BORDER_CLASSES[side],
								THIN_SCROLLBAR_SCOPE,
								'ms-shadow-dialog',
								INNER_EDGE_RADIUS_CLASSES[side][radius ?? 'family'],
								'ms-drawer-transition',
							],
							!isVisible && OFFSCREEN_CLASSES[side],
							panelClassName
						)}
						onClick={(event) => event.stopPropagation()}
						{...slotAttribute(getModalSlotName(slotPrefix, 'panel'))}
					>
						<ToastAnnouncerSlot />
						<ModalHeader
							titleId={titleId}
							title={title}
							onDismiss={dismiss}
							dismissible={dismissible}
							closeLabel={closeLabel}
							unstyled={unstyled}
							slotPrefix={slotPrefix}
							className={clsx(handle && 'ms-overflow-x-clip', headerClassName)}
							closeButtonClassName={closeButtonClassName}
						/>
						<div
							ref={mergedContentRef}
							{...scrollableProps}
							className={clsx(
								'ms-flex-1 ms-overflow-y-auto ms-min-h-0',
								!unstyled && DIALOG_CONTENT,
								// Keeps the scrollbar clear of a handle on the right edge.
								handle && side === 'left' && 'ms-mr-1.5',
								focusClassName,
								className
							)}
							{...slotAttribute(getModalSlotName(slotPrefix, 'content'))}
						>
							<ModalFooterSlotContext.Provider value={footerSlot}>
								{children}
							</ModalFooterSlotContext.Provider>
						</div>
						<ModalFooterSlot
							onSlotChange={setFooterSlot}
							unstyled={unstyled}
							slotPrefix={slotPrefix}
							className={clsx(handle && 'ms-overflow-x-clip', footerClassName)}
						>
							{footer}
						</ModalFooterSlot>
						{handle && (
							<PanelResizeHandle
								handle={handle}
								side={side}
								panelId={panelId}
								slotPrefix="drawer"
								sizeClassName={sizeClassName}
								unstyled={unstyled}
								className={resizeHandleClassName}
							/>
						)}
					</div>
				</div>,
				document.body
			)}
		</DismissGuardContext.Provider>
	);
}
