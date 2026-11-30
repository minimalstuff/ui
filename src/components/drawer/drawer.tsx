import clsx from 'clsx';
import {
	type ReactNode,
	type RefObject,
	useEffect,
	useEffectEvent,
	useId,
	useMemo,
	useState,
} from 'react';
import { createPortal } from 'react-dom';

import {
	INNER_EDGE_RADIUS_CLASSES,
	OFFSCREEN_CLASSES,
	SAFE_AREA_CLASSES,
	SIDE_CLASSES,
	SIZE_CLASSES,
	type DrawerSide,
	type DrawerSize,
} from '#components/drawer/drawer_styles';
import { DismissGuardContext } from '#components/modal/dismiss_guard_context';
import { ModalFooterSlot } from '#components/modal/modal_footer_slot';
import { ModalFooterSlotContext } from '#components/modal/modal_footer_slot_context';
import { ModalHeader } from '#components/modal/modal_header';
import { useGuardedDismiss } from '#components/modal/use_guarded_dismiss';
import { useKeyboardScrollRegion } from '#components/modal/use_keyboard_scroll_region';
import { useModalDialog } from '#components/modal/use_modal_dialog';
import { DRAWER_EXIT_DURATION_MS } from '#components/shared/animation';
import { getMainElement } from '#components/shared/get_main_element';
import { type Radius } from '#components/shared/radius';
import {
	OVERLAY_BG,
	THIN_SCROLLBAR_SCOPE,
} from '#components/shared/surface_tokens';
import { ToastAnnouncerSlot } from '#components/toast/toast_announcer_slot';
import { useDisableHotkeysWhileMounted } from '#hooks/use_disable_hotkeys_while_mounted/use_disable_hotkeys_while_mounted';
import { mergeRefs } from '#lib/merge_refs';

export type { DrawerSide, DrawerSize } from '#components/drawer/drawer_styles';

export interface DrawerProps {
	isOpen: boolean;
	onClose: () => void;
	/** Names the dialog. */
	title: ReactNode;
	children: ReactNode;
	/** Pinned below the body; a `ModalFooter` inside `children` renders in the same place. */
	footer?: ReactNode;
	size?: DrawerSize;
	/** The edge of the viewport the panel is attached to. */
	side?: DrawerSide;
	/** Applied to the corners on the edge facing the page only. Absent, it reads the `edge` family (`--ms-radius-edge`). */
	radius?: Radius;
	/** Applied to the scrollable body. */
	className?: string;
	/** Applied to the `role=dialog` element. A `transform`, `filter` or `backdrop-filter` on the open panel makes it the containing block of `position: fixed` descendants, so Menus opened inside it get clipped. Keep these off the open state. Carries `data-state="open"` or `"closed"`, so `data-[state=closed]:` variants can animate it. Put your own transitions behind `motion-reduce:` variants, since `unstyled` drops the library's reduced-motion handling along with its animations. */
	panelClassName?: string;
	/** Applied to the backdrop element, which carries the click-to-dismiss. */
	backdropClassName?: string;
	/** Strips the library's visual styling (background, shadow, radius, slide transition, backdrop tint, header and body typography and padding), keeping layout, `side`, `size`, scrolling and behaviour. `radius` is ignored. The close button keeps a 24px minimum target size. */
	unstyled?: boolean;
	/** `false` hides the close button and blocks Escape and backdrop dismissal. */
	dismissible?: boolean;
	closeLabel?: string;
	/** Called once per close, when the exit has finished and the panel is unmounted. Not called when the drawer reopens during the exit, nor on an initial render with `isOpen={false}`. */
	onExited?: () => void;
	/** Wins over the first-tabbable rule for where focus lands on open; may point at an element in the body or in the footer. */
	initialFocusRef?: RefObject<HTMLElement | null>;
}

type DrawerDialogProps = Omit<DrawerProps, 'isOpen' | 'onClose'> &
	Required<Pick<DrawerProps, 'size' | 'side' | 'dismissible'>> & {
		isEnded: boolean;
		onDismiss: () => void;
	};

function DrawerDialog({
	isEnded,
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
	unstyled = false,
	dismissible,
	closeLabel,
	initialFocusRef,
}: Readonly<DrawerDialogProps>) {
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

	return (
		<DismissGuardContext.Provider value={registry}>
			{createPortal(
				<div
					className={clsx(
						'ms-fixed ms-inset-0 ms-z-50',
						!unstyled && 'ms-transition-opacity ms-duration-200 ms-ease-out',
						isVisible ? 'ms-opacity-100' : 'ms-opacity-0'
					)}
					onClick={handleBackdropClick}
					onMouseDown={handleBackdropMouseDown}
				>
					<div
						className={clsx(
							'ms-fixed ms-inset-0',
							!unstyled && 'ms-bg-backdrop ms-backdrop-overlay',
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
								OVERLAY_BG,
								THIN_SCROLLBAR_SCOPE,
								'ms-shadow-dialog',
								INNER_EDGE_RADIUS_CLASSES[side][radius ?? 'family'],
								'ms-drawer-transition',
							],
							!isVisible && OFFSCREEN_CLASSES[side],
							panelClassName
						)}
						onClick={(event) => event.stopPropagation()}
					>
						<ToastAnnouncerSlot />
						<ModalHeader
							titleId={titleId}
							title={title}
							onDismiss={dismiss}
							dismissible={dismissible}
							closeLabel={closeLabel}
							unstyled={unstyled}
						/>
						<div
							ref={mergedContentRef}
							{...scrollableProps}
							className={clsx(
								'ms-flex-1 ms-overflow-y-auto ms-min-h-0',
								!unstyled &&
									'ms-px-6 ms-pb-6 ms-text-sm ms-leading-relaxed ms-text-ink-subtle',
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

/**
 * Whether the dialog should stay mounted: while open, and for the exit
 * duration after `isOpen` turns `false` so the panel can slide out.
 * Reopening during that window cancels the unmount.
 */
function useIsMounted(isOpen: boolean, onExited?: () => void): boolean {
	const [hasExited, setHasExited] = useState(!isOpen);
	const notifyExited = useEffectEvent(() => onExited?.());

	if (isOpen && hasExited) setHasExited(false);

	useEffect(() => {
		if (isOpen || hasExited) return;
		const timerId = setTimeout(() => {
			setHasExited(true);
			notifyExited();
		}, DRAWER_EXIT_DURATION_MS);
		return () => clearTimeout(timerId);
	}, [isOpen, hasExited]);

	return isOpen || !hasExited;
}

/** A modal side panel with the same focus handling, stacking and footer slot as `Modal`. */
export function Drawer({
	isOpen,
	onClose,
	size = 'md',
	side = 'right',
	dismissible = true,
	onExited,
	...dialogProps
}: Readonly<DrawerProps>) {
	const isMounted = useIsMounted(isOpen, onExited);

	if (!isMounted) return null;

	return (
		<DrawerDialog
			{...dialogProps}
			isEnded={!isOpen}
			onDismiss={onClose}
			size={size}
			side={side}
			dismissible={dismissible}
		/>
	);
}
