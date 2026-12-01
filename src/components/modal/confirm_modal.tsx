import { type ReactNode, useRef, useState } from 'react';
import { createCallable } from 'react-call';

import { ButtonBase } from '#components/button/button_base';
import { CALLABLE_RELEASE_DELAY_MS } from '#components/modal/callable_release_delay';
import { ConfirmModalTitle } from '#components/modal/confirm_modal_title';
import { HotkeysDisabler } from '#components/modal/hotkeys_disabler';
import { ModalShell } from '#components/modal/modal_shell';
import { type ButtonColor } from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';
import { useLabels } from '#components/ui_provider/use_labels';
import { surfaceError } from '#lib/surface_error';

export type ConfirmModalColor = Extract<
	ButtonColor,
	'primary' | 'danger' | 'success'
>;

export interface ConfirmModalProps {
	title: ReactNode;
	children?: ReactNode;
	confirmLabel?: ReactNode;
	cancelLabel?: ReactNode;
	confirmColor?: ConfirmModalColor;
	/** Corner radius. Absent, it reads the `dialog` family (`--ms-radius-dialog`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	closeLabel?: string;
	onConfirm?: () => void | Promise<void>;
	onError?: (error: unknown) => void;
}

export type ConfirmModalResponse = boolean;

export const ConfirmModal = createCallable<
	ConfirmModalProps,
	ConfirmModalResponse
>(
	({
		call,
		title,
		children,
		confirmLabel,
		cancelLabel,
		confirmColor,
		radius,
		closeLabel,
		onConfirm,
		onError,
	}) => {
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
					title={
						<ConfirmModalTitle title={title} color={resolvedConfirmColor} />
					}
					size="sm"
					radius={radius}
					closeLabel={closeLabel}
					role="alertdialog"
					initialFocusRef={cancelButtonRef}
					footer={
						<>
							<ButtonBase
								ref={cancelButtonRef}
								variant="outline"
								color="neutral"
								onClick={handleCancel}
								disabled={isConfirming}
								size="sm"
							>
								{resolvedCancelLabel}
							</ButtonBase>
							<ButtonBase
								color={resolvedConfirmColor}
								onClick={() => {
									void handleConfirm();
								}}
								loading={isConfirming}
								size="sm"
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
	},
	CALLABLE_RELEASE_DELAY_MS
);
