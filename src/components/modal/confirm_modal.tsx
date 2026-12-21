import { type ReactNode, type RefObject, useRef, useState } from 'react';
import { createCallable } from 'react-call';

import { ButtonBase } from '#components/button/button_base';
import { CALLABLE_RELEASE_DELAY_MS } from '#components/modal/callable_release_delay';
import { type ConfirmModalDefaults } from '#components/modal/confirm_modal_defaults';
import { ConfirmModalTitle } from '#components/modal/confirm_modal_title';
import { HotkeysDisabler } from '#components/modal/hotkeys_disabler';
import { ModalShell } from '#components/modal/modal_shell';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { useLabels } from '#components/ui_provider/use_labels';
import { surfaceError } from '#lib/surface_error';

export type {
	ConfirmModalColor,
	ConfirmModalDefaults,
} from '#components/modal/confirm_modal_defaults';

export interface ConfirmModalProps extends ConfirmModalDefaults {
	/** Question the dialog asks, tinted by `confirmColor`. */
	title: ReactNode;
	/** Body of the dialog, which describes it to screen readers. */
	children?: ReactNode;
	/** Label of the confirm button. Absent, it reads the `confirm` label of `UIProvider`. */
	confirmLabel?: ReactNode;
	/** Label of the cancel button. Absent, it reads the `cancel` label of `UIProvider`. */
	cancelLabel?: ReactNode;
	/** Accessible name of the close button. Absent, it reads the `close` label of `UIProvider`. */
	closeLabel?: string;
	/** Runs when the user confirms. While the returned promise is pending the dialog stays open with the confirm button loading; it closes once the promise resolves. */
	onConfirm?: () => void | Promise<void>;
	/** Called when `onConfirm` rejects or throws; the dialog stays open so the user can retry or cancel. Absent, the error is rethrown asynchronously. */
	onError?: (error: unknown) => void;
	/** Where focus goes when the dialog closes, when it holds a connected element; wins over the element focused when the dialog opened. Use it when the opener may be gone by then (a deleted row, an emptied list). Must be focusable: give a heading or container `tabIndex={-1}`. Read when the dialog closes, so it may point at an element rendered after it opened. Focus already moved elsewhere in the page by then stays there. */
	returnFocusRef?: RefObject<HTMLElement | null>;
}

export type ConfirmModalResponse = boolean;

/**
 * Open it with `ConfirmModal.call(props)`, under a `ModalProvider` mounted
 * inside `UIProvider`: the `components.ConfirmModal` defaults of the provider
 * apply to every call. Its two buttons are parts of the dialog: they ignore the
 * `Button` defaults and are styled by `confirmButtonClassName` and
 * `cancelButtonClassName`.
 */
export const ConfirmModal = createCallable<
	ConfirmModalProps,
	ConfirmModalResponse
>(({ call, ...callProps }) => {
	const {
		title,
		children,
		confirmLabel,
		cancelLabel,
		confirmColor,
		radius,
		className,
		panelClassName,
		backdropClassName,
		headerClassName,
		footerClassName,
		closeButtonClassName,
		confirmButtonClassName,
		cancelButtonClassName,
		closeLabel,
		onConfirm,
		onError,
		returnFocusRef,
	} = useComponentDefaults<typeof callProps>('ConfirmModal', callProps);
	const [hasExited, setHasExited] = useState(false);
	const [isConfirming, setIsConfirming] = useState(false);
	const cancelButtonRef = useRef<HTMLButtonElement>(null);

	const handleCancel = () => {
		if (call.ended) return;
		call.end(false);
	};

	const handleConfirm = async () => {
		if (call.ended) return;
		if (!onConfirm) {
			call.end(true);
			return;
		}

		setIsConfirming(true);
		try {
			await onConfirm();
			call.end(true);
		} catch (error) {
			// The modal stays open so the user can retry or cancel.
			setIsConfirming(false);
			surfaceError(error, onError);
		}
	};

	const labels = useLabels();
	const resolvedConfirmLabel = confirmLabel ?? labels.confirm;
	const resolvedCancelLabel = cancelLabel ?? labels.cancel;
	const resolvedConfirmColor = confirmColor ?? 'primary';

	if (hasExited) return null;

	return (
		<>
			<HotkeysDisabler />
			<ModalShell
				isEnded={call.ended}
				onExitComplete={() => setHasExited(true)}
				onDismiss={handleCancel}
				title={<ConfirmModalTitle title={title} color={resolvedConfirmColor} />}
				size="sm"
				radius={radius}
				className={className}
				panelClassName={panelClassName}
				backdropClassName={backdropClassName}
				headerClassName={headerClassName}
				footerClassName={footerClassName}
				closeButtonClassName={closeButtonClassName}
				closeLabel={closeLabel}
				role="alertdialog"
				slotPrefix="confirm-modal"
				initialFocusRef={cancelButtonRef}
				returnFocusRef={returnFocusRef}
				footer={
					<>
						<ButtonBase
							ref={cancelButtonRef}
							slotName="confirm-modal-cancel"
							variant="subtle"
							color="neutral"
							onClick={handleCancel}
							disabled={isConfirming}
							size="sm"
							className={cancelButtonClassName}
						>
							{resolvedCancelLabel}
						</ButtonBase>
						<ButtonBase
							slotName="confirm-modal-confirm"
							color={resolvedConfirmColor}
							onClick={() => {
								void handleConfirm();
							}}
							loading={isConfirming}
							size="sm"
							className={confirmButtonClassName}
						>
							{resolvedConfirmLabel}
						</ButtonBase>
					</>
				}
			>
				{children}
			</ModalShell>
		</>
	);
}, CALLABLE_RELEASE_DELAY_MS);
