import clsx from 'clsx';
import { useId, useMemo } from 'react';
import { createPortal } from 'react-dom';

import { type BottomSheetProps } from '#components/bottom_sheet/bottom_sheet';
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
import { getMainElement } from '#components/shared/get_main_element';
import {
	OVERLAY_BG,
	THIN_SCROLLBAR_SCOPE,
} from '#components/shared/surface_tokens';
import { ToastAnnouncerSlot } from '#components/toast/toast_announcer_slot';
import { useDisableHotkeysWhileMounted } from '#hooks/use_disable_hotkeys_while_mounted/use_disable_hotkeys_while_mounted';
import { mergeRefs } from '#lib/merge_refs';

export type BottomSheetDialogProps = Omit<
	BottomSheetProps,
	'isOpen' | 'onClose'
> &
	Required<
		Pick<BottomSheetProps, 'height' | 'radius' | 'dismissible' | 'expandable'>
	> & {
		isEnded: boolean;
		onDismiss: () => void;
	};

/** @internal the mounted part of `BottomSheet`: the portalled backdrop and panel, drag, keyboard and expansion handling. */
export function BottomSheetDialog({
	isEnded,
	onDismiss: onClose,
	title,
	children,
	footer,
	height,
	radius,
	expandable,
	onExpandedChange,
	className,
	panelClassName,
	backdropClassName,
	unstyled = false,
	dismissible,
	closeLabel,
	initialFocusRef,
	returnFocusRef,
}: Readonly<BottomSheetDialogProps>) {
	useDisableHotkeysWhileMounted();
	const titleId = useId();
	const { dismiss, registry } = useGuardedDismiss({
		onDismiss: onClose,
		isEnded,
	});
	const {
		dialogRef,
		contentRef,
		footerSlot,
		setFooterSlot,
		isVisible,
		handleBackdropClick,
		handleBackdropMouseDown,
	} = useModalDialog({
		isEnded,
		onDismiss: dismiss,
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
		if (!isExpanded) return dismiss();
		collapse();
		return false;
	};
	const canExpand = expandable && !isExpanded;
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
	} = useKeyboardScrollRegion({ labelledBy: titleId });
	const mergedContentRef = useMemo(
		() => mergeRefs(contentRef, scrollRegionRef),
		[contentRef, scrollRegionRef]
	);

	const expandButton = expandable && (
		<BottomSheetExpandButton
			isExpanded={isExpanded}
			onToggle={toggle}
			unstyled={unstyled}
		/>
	);
	const topRadiusClasses = isExpanded
		? 'rounded-t-none'
		: TOP_RADIUS_CLASSES[radius];

	return (
		<DismissGuardContext.Provider value={registry}>
			{createPortal(
				<div
					className={clsx(
						'fixed inset-0 z-50',
						!unstyled && 'transition-opacity duration-200 ease-out',
						isVisible ? 'opacity-100' : 'opacity-0'
					)}
					onClick={handleBackdropClick}
					onMouseDown={handleBackdropMouseDown}
				>
					<div
						className={clsx(
							'fixed inset-0',
							!unstyled && 'bg-black/60 backdrop-blur-md',
							backdropClassName
						)}
						aria-hidden="true"
					/>
					<div
						ref={dialogRef}
						role="dialog"
						aria-modal="true"
						aria-labelledby={titleId}
						tabIndex={-1}
						data-bottom-sheet=""
						data-state={isVisible ? 'open' : 'closed'}
						inert={isEnded}
						className={clsx(
							PANEL_LAYOUT_CLASSES,
							isExpanded ? EXPANDED_CLASSES : HEIGHT_CLASSES[height],
							!unstyled && [
								OVERLAY_BG,
								THIN_SCROLLBAR_SCOPE,
								'shadow-2xl',
								topRadiusClasses,
								TRANSITION_CLASSES,
							],
							!isVisible && OFFSCREEN_CLASSES,
							panelClassName
						)}
						onClick={(event) => event.stopPropagation()}
					>
						{dismissible && !isExpanded && (
							<BottomSheetHandle core={core} unstyled={unstyled} />
						)}
						<ToastAnnouncerSlot />
						<ModalHeader
							titleId={titleId}
							title={title}
							onDismiss={dismiss}
							dismissible={dismissible}
							closeLabel={closeLabel}
							unstyled={unstyled}
							actions={expandButton}
						/>
						<div
							ref={mergedContentRef}
							{...scrollableProps}
							className={clsx(
								'flex-1 overflow-y-auto min-h-0 overscroll-y-contain',
								!unstyled &&
									'px-6 pb-6 text-sm leading-relaxed text-gray-600 dark:text-gray-400',
								focusClassName,
								className
							)}
						>
							<ModalFooterSlotContext.Provider value={footerSlot}>
								{children}
							</ModalFooterSlotContext.Provider>
						</div>
						<ModalFooterSlot onSlotChange={setFooterSlot} unstyled={unstyled}>
							{footer}
						</ModalFooterSlot>
					</div>
				</div>,
				document.body
			)}
		</DismissGuardContext.Provider>
	);
}
