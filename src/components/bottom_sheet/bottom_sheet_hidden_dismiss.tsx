import { useKeepFocusInDialog } from '#components/bottom_sheet/use_keep_focus_in_dialog';
import { useLabels } from '#components/ui_provider/use_labels';

interface BottomSheetHiddenDismissProps {
	onDismiss: () => void;
	/** Wins over `closeLabel` and the `close` label. */
	handleLabel?: string;
	closeLabel?: string;
}

/**
 * @internal stands in for the handle where a dismissible sheet shows neither a
 * handle nor a header (centered and untitled): without it a touch screen reader,
 * which has no Escape key, could not close the dialog. Never visible, so it
 * stays out of the tab order.
 */
export function BottomSheetHiddenDismiss({
	onDismiss,
	handleLabel,
	closeLabel,
}: Readonly<BottomSheetHiddenDismissProps>) {
	const labels = useLabels();
	const buttonRef = useKeepFocusInDialog<HTMLButtonElement>();

	return (
		<button
			ref={buttonRef}
			type="button"
			tabIndex={-1}
			className="ms-sr-only"
			onClick={onDismiss}
		>
			{handleLabel ?? closeLabel ?? labels.close}
		</button>
	);
}
