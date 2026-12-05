import clsx from 'clsx';
import { useId, useMemo } from 'react';
import { createPortal } from 'react-dom';

import { type BottomSheetProps } from '#components/bottom_sheet/bottom_sheet';
import { type BottomSheetCloseReason } from '#components/bottom_sheet/bottom_sheet_close_reason';
import { BottomSheetExpandButton } from '#components/bottom_sheet/bottom_sheet_expand_button';
import { BottomSheetHandle } from '#components/bottom_sheet/bottom_sheet_handle';
import {
	EXPANDED_CLASSES,
	HEIGHT_CLASSES,
	OFFSCREEN_CLASSES,
	PANEL_LAYOUT_CLASSES,
	TOP_RADIUS_CLASSES,
	TRANSITION_CLASSES,
} from '#components/bottom_sheet/bottom_sheet_styles';
import { useKeyboardInset } from '#components/bottom_sheet/use_keyboard_inset';
import { useSheetContentDrag } from '#components/bottom_sheet/use_sheet_content_drag';
import { useSheetDragCore } from '#components/bottom_sheet/use_sheet_drag_core';
import { useSheetExpansion } from '#components/bottom_sheet/use_sheet_expansion';
import { DismissGuardContext } from '#components/modal/dismiss_guard_context';
import { ModalFooterSlot } from '#components/modal/modal_footer_slot';
import { ModalFooterSlotContext } from '#components/modal/modal_footer_slot_context';
import { ModalHeader } from '#components/modal/modal_header';
import { useGuardedDismiss } from '#components/modal/use_guarded_dismiss';
import { useKeyboardScrollRegion } from '#components/modal/use_keyboard_scroll_region';
import { useModalDialog } from '#components/modal/use_modal_dialog';
import {
	DIALOG_BG,
	DIALOG_BORDER_COLOR,
	DIALOG_BORDER_TOP_WIDTH,
	DIALOG_CONTENT,
	DIALOG_CONTENT_TOP_PADDING,
} from '#components/shared/dialog_styles';
import { DIALOG_UNNAMED_GUIDANCE } from '#components/shared/dialog_unnamed_guidance';
import { getMainElement } from '#components/shared/get_main_element';
import { THIN_SCROLLBAR_SCOPE } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { useWarnUnnamed } from '#components/shared/use_warn_unnamed';
import { ToastAnnouncerSlot } from '#components/toast/toast_announcer_slot';
import { useDisableHotkeysWhileMounted } from '#hooks/use_disable_hotkeys_while_mounted/use_disable_hotkeys_while_mounted';
import { mergeRefs } from '#lib/merge_refs';

export type BottomSheetDialogProps = Omit<
	BottomSheetProps,
	'isOpen' | 'onClose'
> &
	Required<Pick<BottomSheetProps, 'height' | 'dismissible' | 'expandable'>> & {
		isEnded: boolean;
		/** Called once the exit transition has ended after `isEnded` turned `true`. */
		onExitComplete: () => void;
		onDismiss: (reason: BottomSheetCloseReason) => void;
	};

/** @internal the mounted part of `BottomSheet`: the portalled backdrop and panel, drag, keyboard and expansion handling. */
export function BottomSheetDialog({
	isEnded,
	onExitComplete,
	onDismiss: onClose,
	title,
	'aria-label': ariaLabel,
	children,
	footer,
	height,
	radius,
	expandable,
	onExpandedChange,
	className,
	panelClassName,
	backdropClassName,
	headerClassName,
	footerClassName,
	closeButtonClassName,
	expandButtonClassName,
	unstyled = false,
	dismissible,
	closeLabel,
	handleLabel,
	initialFocusRef,
	returnFocusRef,
}: Readonly<BottomSheetDialogProps>) {
	useDisableHotkeysWhileMounted();
	const titleId = useId();
	const { dismiss, registry } = useGuardedDismiss<[BottomSheetCloseReason]>({
		onDismiss: onClose,
		isEnded,
	});
	useWarnUnnamed(
		'BottomSheet',
		Boolean(title) || Boolean(ariaLabel?.trim()),
		DIALOG_UNNAMED_GUIDANCE
	);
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
		onDismiss: () => dismiss('escape'),
		onBackdropDismiss: () => dismiss('backdrop'),
		dismissible,
		initialFocusRef,
		returnFocusRef,
		initialFocusFallbackScope: 'content',
		getFocusFallback: getMainElement,
	});
	const { isExpanded, toggle, expand, collapse } = useSheetExpansion({
		isEnded,
		onExpandedChange,
	});

	const handleRelease = () => {
		if (!isExpanded) return dismiss('drag');
		collapse();
		return false;
	};
	const isExpandable = expandable && Boolean(title);
	const canExpand = isExpandable && !isExpanded;
	const core = useSheetDragCore({
		dialogRef,
		isEnded,
		isExpanded,
		canExpand,
		onExpand: expand,
		onRelease: handleRelease,
	});
	useSheetContentDrag({
		dialogRef,
		bodyRef: contentRef,
		footerSlot,
		core,
		canDragDown: dismissible || isExpanded,
		canDragUp: canExpand,
	});
	useKeyboardInset(dialogRef, isEnded);

	const {
		ref: scrollRegionRef,
		scrollableProps,
		focusClassName,
	} = useKeyboardScrollRegion({
		labelledBy: title ? titleId : undefined,
		label: ariaLabel,
	});
	const mergedContentRef = useMemo(
		() => mergeRefs(contentRef, scrollRegionRef),
		[contentRef, scrollRegionRef]
	);

	const hasHandle = dismissible && !isExpanded;
	const needsContentTopPadding = !title && !hasHandle;
	const expandButton = isExpandable && (
		<BottomSheetExpandButton
			isExpanded={isExpanded}
			onToggle={toggle}
			unstyled={unstyled}
			className={expandButtonClassName}
		/>
	);
	const topRadiusClasses = isExpanded
		? 'ms-rounded-t-none'
		: TOP_RADIUS_CLASSES[radius ?? 'family'];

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
					{...slotAttribute('bottom-sheet')}
				>
					<div
						className={clsx(
							'ms-fixed ms-inset-0',
							!unstyled && 'ms-bg-backdrop ms-backdrop-overlay',
							backdropClassName
						)}
						aria-hidden="true"
						{...slotAttribute('bottom-sheet-backdrop')}
					/>
					<div
						ref={dialogRef}
						role="dialog"
						aria-modal="true"
						aria-labelledby={title ? titleId : undefined}
						aria-label={title ? undefined : ariaLabel}
						tabIndex={-1}
						data-bottom-sheet=""
						data-state={isVisible ? 'open' : 'closed'}
						inert={isEnded}
						className={clsx(
							PANEL_LAYOUT_CLASSES,
							isExpanded ? EXPANDED_CLASSES : HEIGHT_CLASSES[height],
							!unstyled && [
								'ms-scheme ms-font-base',
								DIALOG_BG,
								DIALOG_BORDER_COLOR,
								DIALOG_BORDER_TOP_WIDTH,
								THIN_SCROLLBAR_SCOPE,
								'ms-shadow-dialog',
								topRadiusClasses,
								TRANSITION_CLASSES,
							],
							!isVisible && OFFSCREEN_CLASSES,
							panelClassName
						)}
						onClick={(event) => event.stopPropagation()}
						{...slotAttribute('bottom-sheet-panel')}
					>
						{hasHandle && (
							<BottomSheetHandle
								core={core}
								onTap={() => dismiss('handle')}
								handleLabel={handleLabel}
								closeLabel={closeLabel}
								unstyled={unstyled}
							/>
						)}
						<ToastAnnouncerSlot />
						{title && (
							<ModalHeader
								titleId={titleId}
								title={title}
								onDismiss={() => dismiss('close-button')}
								dismissible={dismissible}
								closeLabel={closeLabel}
								unstyled={unstyled}
								actions={expandButton}
								slotPrefix="bottom-sheet"
								actionsSlot="bottom-sheet-actions"
								className={headerClassName}
								closeButtonClassName={closeButtonClassName}
							/>
						)}
						<div
							ref={mergedContentRef}
							{...scrollableProps}
							className={clsx(
								'ms-flex-1 ms-overflow-y-auto ms-min-h-0 ms-overscroll-y-contain',
								!unstyled && DIALOG_CONTENT,
								!unstyled &&
									needsContentTopPadding &&
									DIALOG_CONTENT_TOP_PADDING,
								focusClassName,
								className
							)}
							{...slotAttribute('bottom-sheet-content')}
						>
							<ModalFooterSlotContext.Provider value={footerSlot}>
								{children}
							</ModalFooterSlotContext.Provider>
						</div>
						<ModalFooterSlot
							onSlotChange={setFooterSlot}
							unstyled={unstyled}
							slotPrefix="bottom-sheet"
							className={footerClassName}
						>
							{footer}
						</ModalFooterSlot>
					</div>
				</div>,
				document.body
			)}
		</DismissGuardContext.Provider>
	);
}
