import clsx from 'clsx';
import { type ReactNode, type RefObject, useId, useMemo } from 'react';
import { createPortal } from 'react-dom';

import { ModalFooterSlot } from '#components/modal/modal_footer_slot';
import { ModalFooterSlotContext } from '#components/modal/modal_footer_slot_context';
import { ModalHeader } from '#components/modal/modal_header';
import {
	MODAL_SHEET_RADIUS_CLASSES,
	MODAL_SHEET_SIZE_CLASSES,
} from '#components/modal/modal_sheet_classes';
import { useKeyboardScrollRegion } from '#components/modal/use_keyboard_scroll_region';
import { useModalDialog } from '#components/modal/use_modal_dialog';
import {
	DIALOG_BG,
	DIALOG_BORDER_COLOR,
	DIALOG_BORDER_WIDTH,
	DIALOG_CONTENT,
	DIALOG_CONTENT_TOP_PADDING,
} from '#components/shared/dialog_styles';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import { THIN_SCROLLBAR_SCOPE } from '#components/shared/surface_tokens';
import { useWarnUnnamed } from '#components/shared/use_warn_unnamed';
import { ToastAnnouncerSlot } from '#components/toast/toast_announcer_slot';
import { mergeRefs } from '#lib/merge_refs';

const MODAL_UNNAMED_GUIDANCE =
	'a dialog needs an accessible name. Provide a non-empty `title` or `aria-label` prop.';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export type ModalHeight = 'auto' | 'fixed';

export type ModalPhoneLayout = 'center' | 'sheet';

export type ModalRole = 'dialog' | 'alertdialog';

interface ModalShellProps {
	isEnded: boolean;
	/** Called once the shell has finished its exit transition after `isEnded` turned `true`: the owner unmounts it then. */
	onExitComplete: () => void;
	onDismiss: () => void;
	title?: ReactNode;
	children: ReactNode;
	footer?: ReactNode;
	size?: ModalSize;
	/** `auto` sizes the dialog to its content up to the viewport; `fixed` gives it a stable height and leaves scrolling to the content, so a child with `flex-1 min-h-0 overflow-y-auto` scrolls on its own between the pinned header and footer. */
	height?: ModalHeight;
	/** `sheet` turns the dialog into a bottom sheet below the `sm` breakpoint (full width, flush with the bottom edge, only the top corners rounded, at most 85svh tall, bottom padding clearing the safe area, sliding up on open and down on close; plain fade under reduced motion). From `sm` up it renders as `center`. With `height="fixed"` the sheet is 85svh tall on phones. `unstyled` keeps the sheet position and size but drops radius and the slide. */
	phoneLayout?: ModalPhoneLayout;
	radius?: Radius;
	className?: string;
	/** Applied to the `role=dialog` element. A `transform`, `filter` or `backdrop-filter` on the open panel makes it the containing block of `position: fixed` descendants, so Menus opened inside it get clipped. Keep these off the open state. Carries `data-state="open"` or `"closed"`, so `data-[state=closed]:` variants can animate it. Put your own transitions behind `motion-reduce:` variants, since `unstyled` drops the library's reduced-motion handling along with its animations. */
	panelClassName?: string;
	/** Applied to the backdrop element, which carries the click-to-dismiss. */
	backdropClassName?: string;
	/** Strips the library's visual styling (background, shadow, radius, transitions, backdrop tint, header and content typography and padding), keeping layout, sizing, scrolling and behaviour. `radius` is ignored. The close button keeps a 24px minimum target size. */
	unstyled?: boolean;
	dismissible?: boolean;
	closeLabel?: string;
	/** `alertdialog` is described by its body content, so this sets `aria-describedby` to the content wrapper's id when there are children. */
	role?: ModalRole;
	/** Wins over the first-tabbable rule for where focus lands on open, once it holds an element. */
	initialFocusRef?: RefObject<HTMLElement | null>;
	/** Names the dialog when there is no `title`; ignored when `title` is set since the title labels it. */
	'aria-label'?: string;
}

const SIZE_CLASSES = {
	sm: 'ms-max-w-md',
	md: 'ms-max-w-lg',
	lg: 'ms-max-w-2xl',
	xl: 'ms-max-w-4xl',
} as const;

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
	unstyled = false,
	dismissible = true,
	closeLabel,
	role = 'dialog',
	initialFocusRef,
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
	const isSheet = phoneLayout === 'sheet';

	const hasDescribedByContent = role === 'alertdialog' && Boolean(children);

	return createPortal(
		<div
			ref={rootRef}
			className={clsx(
				'ms-fixed ms-inset-0 ms-z-50 ms-flex ms-justify-center',
				isSheet
					? 'ms-modal-sheet-backdrop'
					: 'ms-items-start ms-modal-backdrop-padding',
				!unstyled && 'ms-transition-opacity ms-duration-normal ms-ease-out',
				isVisible ? 'ms-opacity-100' : 'ms-opacity-0'
			)}
			onClick={handleBackdropClick}
			onMouseDown={handleBackdropMouseDown}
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
				className={clsx(
					'ms-relative ms-w-full',
					isSheet ? MODAL_SHEET_SIZE_CLASSES[size] : SIZE_CLASSES[size],
					HEIGHT_CLASSES[height],
					isSheet && 'ms-modal-sheet-panel',
					isSheet && height === 'fixed' && 'ms-modal-sheet-height-fixed',
					'ms-modal-max-height ms-overflow-hidden ms-flex ms-flex-col',
					'focus:ms-outline-none',
					!unstyled && [
						'ms-scheme ms-font-base',
						DIALOG_BG,
						DIALOG_BORDER_COLOR,
						isSheet ? 'ms-modal-sheet-border' : DIALOG_BORDER_WIDTH,
						THIN_SCROLLBAR_SCOPE,
						'ms-shadow-dialog',
						isSheet
							? MODAL_SHEET_RADIUS_CLASSES[radius ?? 'family']
							: getRadiusClass(radius, 'dialog'),
						'ms-transition-all ms-duration-normal ms-ease-out',
						isVisible
							? 'ms-opacity-100'
							: isSheet
								? 'ms-modal-sheet-closed'
								: 'ms-modal-panel-closed',
					],
					panelClassName
				)}
				onClick={(e) => e.stopPropagation()}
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
	);
}
