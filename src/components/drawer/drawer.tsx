import clsx from 'clsx';
import { type ReactNode, type RefObject, useId, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';

import { type DrawerDefaults } from '#components/drawer/drawer_defaults';
import {
	BORDER_CLASSES,
	INNER_EDGE_RADIUS_CLASSES,
	OFFSCREEN_CLASSES,
	SAFE_AREA_CLASSES,
	SIDE_CLASSES,
	SIZE_CLASSES,
} from '#components/drawer/drawer_styles';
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
	DIALOG_CONTENT,
} from '#components/shared/dialog_styles';
import { getMainElement } from '#components/shared/get_main_element';
import { PanelResizeHandle } from '#components/shared/panel_resize/panel_resize_handle';
import type { PanelResizeControl } from '#components/shared/panel_resize/panel_resize_props';
import { usePanelResize } from '#components/shared/panel_resize/use_panel_resize';
import { THIN_SCROLLBAR_SCOPE } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { useExitMount } from '#components/shared/use_exit_mount';
import { ToastAnnouncerSlot } from '#components/toast/toast_announcer_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { useDisableHotkeysWhileMounted } from '#hooks/use_disable_hotkeys_while_mounted/use_disable_hotkeys_while_mounted';
import { mergeRefs } from '#lib/merge_refs';

export type { DrawerSide, DrawerSize } from '#components/drawer/drawer_styles';
export type { DrawerDefaults } from '#components/drawer/drawer_defaults';

export interface DrawerProps extends DrawerDefaults, PanelResizeControl {
	isOpen: boolean;
	onClose: () => void;
	/** Names the dialog. */
	title: ReactNode;
	children: ReactNode;
	/** Pinned below the body; a `ModalFooter` inside `children` renders in the same place. */
	footer?: ReactNode;
	/** `false` hides the close button and blocks Escape and backdrop dismissal. */
	dismissible?: boolean;
	closeLabel?: string;
	/** Called once per close, when the exit has finished and the panel is unmounted. Not called when the drawer reopens during the exit, nor on an initial render with `isOpen={false}`. */
	onExited?: () => void;
	/** Wins over the first-tabbable rule for where focus lands on open; may point at an element in the body or in the footer. */
	initialFocusRef?: RefObject<HTMLElement | null>;
	/** Where focus goes when the dialog closes, when it holds a connected element; wins over the element focused when the dialog opened. Use it when the opener may be gone by then (a deleted row, an emptied list). Must be focusable: give a heading or container `tabIndex={-1}`. Read when the dialog closes, so it may point at an element rendered after it opened. Focus already moved elsewhere in the page by then stays there. */
	returnFocusRef?: RefObject<HTMLElement | null>;
}

type DrawerDialogProps = Omit<DrawerProps, 'isOpen' | 'onClose'> &
	Required<Pick<DrawerProps, 'size' | 'side' | 'dismissible'>> & {
		isEnded: boolean;
		/** Called once the exit transition has ended after `isEnded` turned `true`. */
		onExitComplete: () => void;
		onDismiss: () => void;
	};

function DrawerDialog({
	isEnded,
	onExitComplete,
	onDismiss: onClose,
	title,
	children,
	footer,
	size,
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
	const panelId = useId();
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
					{...slotAttribute('drawer')}
				>
					<div
						className={clsx(
							'ms-fixed ms-inset-0',
							!unstyled && 'ms-bg-backdrop ms-backdrop-overlay',
							backdropClassName
						)}
						aria-hidden="true"
						{...slotAttribute('drawer-backdrop')}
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
							'ms-fixed ms-inset-y-0 ms-h-full ms-flex ms-flex-col ms-overflow-hidden',
							SIDE_CLASSES[side],
							SAFE_AREA_CLASSES[side],
							SIZE_CLASSES[size],
							'focus:ms-outline-none',
							!unstyled && [
								'ms-scheme ms-font-base',
								DIALOG_BG,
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
						{...slotAttribute('drawer-panel')}
					>
						<ToastAnnouncerSlot />
						<ModalHeader
							titleId={titleId}
							title={title}
							onDismiss={dismiss}
							dismissible={dismissible}
							closeLabel={closeLabel}
							unstyled={unstyled}
							slotPrefix="drawer"
							className={headerClassName}
							closeButtonClassName={closeButtonClassName}
						/>
						<div
							ref={mergedContentRef}
							{...scrollableProps}
							className={clsx(
								'ms-flex-1 ms-overflow-y-auto ms-min-h-0',
								!unstyled && DIALOG_CONTENT,
								// Keeps the scrollbar clear of a handle on the right edge.
								handle && side === 'left' && 'ms-mr-3',
								focusClassName,
								className
							)}
							{...slotAttribute('drawer-content')}
						>
							<ModalFooterSlotContext.Provider value={footerSlot}>
								{children}
							</ModalFooterSlotContext.Provider>
						</div>
						<ModalFooterSlot
							onSlotChange={setFooterSlot}
							unstyled={unstyled}
							slotPrefix="drawer"
							className={footerClassName}
						>
							{footer}
						</ModalFooterSlot>
						{handle && (
							<PanelResizeHandle
								handle={handle}
								side={side}
								panelId={panelId}
								slotPrefix="drawer"
								sizeClassName={SIZE_CLASSES[size]}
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

/** A modal side panel with the same focus handling, stacking and footer slot as `Modal`. */
export function Drawer(drawerProps: Readonly<DrawerProps>) {
	const {
		isOpen,
		onClose,
		size = 'md',
		side = 'right',
		dismissible = true,
		onExited,
		...dialogProps
	} = useComponentDefaults('Drawer', drawerProps);
	const { isMounted, completeExit } = useExitMount(isOpen, onExited);

	if (!isMounted) return null;

	return (
		<DrawerDialog
			{...dialogProps}
			isEnded={!isOpen}
			onExitComplete={completeExit}
			onDismiss={onClose}
			size={size}
			side={side}
			dismissible={dismissible}
		/>
	);
}
