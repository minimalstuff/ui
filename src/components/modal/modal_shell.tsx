import clsx from 'clsx';
import { type ReactNode, type RefObject, useId, useMemo } from 'react';
import { createPortal } from 'react-dom';

import { ModalFooterSlot } from '#components/modal/modal_footer_slot';
import { ModalFooterSlotContext } from '#components/modal/modal_footer_slot_context';
import { ModalHeader } from '#components/modal/modal_header';
import type {
	ModalHeight,
	ModalPhoneLayout,
} from '#components/modal/modal_layout';
import {
	getModalSizeClasses,
	MODAL_SHEET_RADIUS_CLASSES,
} from '#components/modal/modal_sheet_classes';
import type { ModalSize } from '#components/modal/modal_size';
import {
	getModalSlotName,
	type ModalSlotPrefix,
} from '#components/modal/modal_slot_prefix';
import { useKeyboardScrollRegion } from '#components/modal/use_keyboard_scroll_region';
import { useModalDialog } from '#components/modal/use_modal_dialog';
import {
	DIALOG_BG,
	DIALOG_BORDER_COLOR,
	DIALOG_BORDER_WIDTH,
	DIALOG_CONTENT,
	DIALOG_CONTENT_TOP_PADDING,
} from '#components/shared/dialog_styles';
import { getMainElement } from '#components/shared/get_main_element';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import { THIN_SCROLLBAR_SCOPE } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { useWarnUnnamed } from '#components/shared/use_warn_unnamed';
import { ToastAnnouncerSlot } from '#components/toast/toast_announcer_slot';
import { mergeRefs } from '#lib/merge_refs';

const MODAL_UNNAMED_GUIDANCE =
	'a dialog needs an accessible name. Provide a non-empty `title` or `aria-label` prop.';

export type { ModalSize } from '#components/modal/modal_size';

export type {
	ModalHeight,
	ModalPhoneLayout,
} from '#components/modal/modal_layout';

export type ModalRole = 'dialog' | 'alertdialog';

interface ModalShellProps {
	isEnded: boolean;
	/** Called once the shell has finished its exit transition after `isEnded` turned `true`: the owner unmounts it then. */
	onExitComplete: () => void;
	onDismiss: () => void;
	title?: ReactNode;
	children: ReactNode;
	footer?: ReactNode;
	/** Width of the dialog: `sm`, `md`, `lg` and `xl` read `--ms-modal-max-width-<size>` and `--ms-modal-width`; `full` fills the viewport minus the safe areas, on phones too (a `phoneLayout` of `sheet` has no effect with it), ignoring those hooks and `--ms-modal-max-height`; its corners are square unless `radius` is set, and an open one moves the toasts to the top like a bottom sheet does, since its footer sits on the bottom edge. An on-screen keyboard can still cover a pinned footer on iOS, as with the other sizes. */
	size?: ModalSize;
	/** `auto` sizes the dialog to its content up to the viewport; `fixed` gives it a stable height and leaves scrolling to the content, so a child with `flex-1 min-h-0 overflow-y-auto` scrolls on its own between the pinned header and footer. */
	height?: ModalHeight;
	/** `sheet` turns the dialog into a bottom sheet below the `sm` breakpoint (full width, flush with the bottom edge, only the top corners rounded, at most 85svh tall, bottom padding clearing the safe area, sliding up on open and down on close; plain fade under reduced motion). From `sm` up it renders as `center`. With `height="fixed"` the sheet is 85svh tall on phones. `unstyled` keeps the sheet position, size and slide but drops the radius. */
	phoneLayout?: ModalPhoneLayout;
	radius?: Radius;
	className?: string;
	/** Applied to the `role=dialog` element. A `transform`, `filter` or `backdrop-filter` on the open panel makes it the containing block of `position: fixed` descendants, so Menus opened inside it get clipped. Keep these off the open state. Carries `data-state="open"` or `"closed"`, so `data-[state=closed]:` variants can animate it. */
	panelClassName?: string;
	/** Applied to the backdrop element, which carries the click-to-dismiss. */
	backdropClassName?: string;
	/** Class on the title row. */
	headerClassName?: string;
	/** Class on the pinned footer element. */
	footerClassName?: string;
	/** Class on the close button. */
	closeButtonClassName?: string;
	/** The dialog this shell renders, which names its slots. Defaults to `modal`. */
	slotPrefix?: ModalSlotPrefix;
	/** Strips the library's visual styling (background, border, shadow, radius, backdrop tint, header and content typography and padding), keeping layout, sizing, scrolling, behaviour and the open and close animation, reduced-motion handling included (the fade of the backdrop, the scale or slide of the panel). `radius` is ignored. The close button keeps a 24px minimum target size. */
	unstyled?: boolean;
	dismissible?: boolean;
	closeLabel?: string;
	/** `alertdialog` is described by its body content, so this sets `aria-describedby` to the content wrapper's id when there are children. */
	role?: ModalRole;
	/** Wins over the first-tabbable rule for where focus lands on open, once it holds an element. */
	initialFocusRef?: RefObject<HTMLElement | null>;
	/** Where focus goes when the dialog closes, when it holds a connected element; wins over the element focused when the dialog opened. Use it when the opener may be gone by then (a deleted row, an emptied list). Must be focusable: give a heading or container `tabIndex={-1}`. Read when the dialog closes, so it may point at an element rendered after it opened. */
	returnFocusRef?: RefObject<HTMLElement | null>;
	/** Names the dialog when there is no `title`; ignored when `title` is set since the title labels it. */
	'aria-label'?: string;
}

function getBackdropLayoutClasses(isSheet: boolean, isFull: boolean): string {
	if (isFull) return 'ms-items-stretch ms-modal-backdrop-full';
	if (isSheet) return 'ms-modal-sheet-backdrop';
	return 'ms-items-start ms-modal-backdrop-padding';
}

function getPanelRadiusClasses({
	radius,
	isSheet,
	isFull,
}: Readonly<{
	radius: Radius | undefined;
	isSheet: boolean;
	isFull: boolean;
}>): string {
	if (isFull && radius === undefined) return 'ms-rounded-none';
	if (isSheet) return MODAL_SHEET_RADIUS_CLASSES[radius ?? 'family'];
	return getRadiusClass(radius, 'dialog');
}

function getClosedClasses(isSheet: boolean): string {
	return isSheet ? 'ms-modal-sheet-closed' : 'ms-modal-panel-closed';
}

const HEIGHT_CLASSES = {
	auto: '',
	fixed: 'ms-modal-height-fixed',
} as const;

const CONTENT_OVERFLOW_CLASSES = {
	auto: 'ms-overflow-y-auto',
	fixed: 'ms-overflow-hidden ms-flex ms-flex-col',
} as const;

export function ModalShell({
	isEnded,
	onExitComplete,
	onDismiss,
	title,
	children,
	footer,
	size = 'md',
	height = 'auto',
	phoneLayout = 'center',
	radius,
	className,
	panelClassName,
	backdropClassName,
	headerClassName,
	footerClassName,
	closeButtonClassName,
	slotPrefix = 'modal',
	unstyled = false,
	dismissible = true,
	closeLabel,
	role = 'dialog',
	initialFocusRef,
	returnFocusRef,
	'aria-label': ariaLabel,
}: Readonly<ModalShellProps>) {
	const titleId = useId();
	const contentId = useId();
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
		onDismiss,
		dismissible,
		initialFocusRef,
		returnFocusRef,
		getFocusFallback: getMainElement,
	});

	useWarnUnnamed(
		'Modal',
		Boolean(title) || Boolean(ariaLabel?.trim()),
		MODAL_UNNAMED_GUIDANCE
	);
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
	const isAutoHeight = height === 'auto';
	const isFull = size === 'full';
	const isSheet = phoneLayout === 'sheet' && !isFull;

	const hasDescribedByContent = role === 'alertdialog' && Boolean(children);

	return createPortal(
		<div
			ref={rootRef}
			className={clsx(
				'ms-fixed ms-inset-0 ms-z-50 ms-flex ms-justify-center',
				getBackdropLayoutClasses(isSheet, isFull),
				'ms-transition-opacity ms-duration-normal ms-ease-out',
				isVisible ? 'ms-opacity-100' : 'ms-opacity-0'
			)}
			onClick={handleBackdropClick}
			onMouseDown={handleBackdropMouseDown}
			{...slotAttribute(getModalSlotName(slotPrefix))}
		>
			<div
				className={clsx(
					'ms-fixed ms-inset-0',
					!unstyled && [
						'ms-bg-backdrop ms-backdrop-overlay',
						'ms-transition-opacity ms-duration-normal ms-ease-out',
						isVisible ? 'ms-opacity-100' : 'ms-opacity-0',
					],
					backdropClassName
				)}
				aria-hidden="true"
				{...slotAttribute(getModalSlotName(slotPrefix, 'backdrop'))}
			/>
			<div
				ref={dialogRef}
				role={role}
				aria-modal="true"
				aria-labelledby={title ? titleId : undefined}
				aria-label={title ? undefined : ariaLabel}
				aria-describedby={hasDescribedByContent ? contentId : undefined}
				tabIndex={-1}
				data-state={isVisible ? 'open' : 'closed'}
				inert={isEnded}
				data-phone-layout={isSheet ? 'sheet' : undefined}
				data-modal-size={isFull ? 'full' : undefined}
				className={clsx(
					'ms-relative',
					getModalSizeClasses(size, isSheet),
					!isFull && HEIGHT_CLASSES[height],
					isSheet && 'ms-modal-sheet-panel',
					isSheet && height === 'fixed' && 'ms-modal-sheet-height-fixed',
					!isFull && 'ms-modal-max-height',
					'ms-overflow-hidden ms-flex ms-flex-col',
					'focus:ms-outline-none',
					'ms-transition-all ms-duration-normal ms-ease-out',
					isVisible ? 'ms-opacity-100' : getClosedClasses(isSheet),
					!unstyled && [
						'ms-scheme ms-font-base',
						DIALOG_BG,
						DIALOG_BORDER_COLOR,
						isSheet ? 'ms-modal-sheet-border' : DIALOG_BORDER_WIDTH,
						THIN_SCROLLBAR_SCOPE,
						'ms-shadow-dialog',
						getPanelRadiusClasses({ radius, isSheet, isFull }),
					],
					panelClassName
				)}
				onClick={(e) => e.stopPropagation()}
				{...slotAttribute(getModalSlotName(slotPrefix, 'panel'))}
			>
				<ToastAnnouncerSlot />
				{title && (
					<ModalHeader
						titleId={titleId}
						title={title}
						onDismiss={onDismiss}
						dismissible={dismissible}
						closeLabel={closeLabel}
						unstyled={unstyled}
						slotPrefix={slotPrefix}
						className={headerClassName}
						closeButtonClassName={closeButtonClassName}
					/>
				)}
				<div
					ref={mergedContentRef}
					id={hasDescribedByContent ? contentId : undefined}
					{...(isAutoHeight ? scrollableProps : undefined)}
					className={clsx(
						'ms-flex-1 ms-min-h-0',
						!unstyled && DIALOG_CONTENT,
						CONTENT_OVERFLOW_CLASSES[height],
						!unstyled && !title && DIALOG_CONTENT_TOP_PADDING,
						isAutoHeight && focusClassName,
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
					className={footerClassName}
				>
					{footer}
				</ModalFooterSlot>
			</div>
		</div>,
		document.body
	);
}
