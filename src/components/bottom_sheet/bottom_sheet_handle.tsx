import clsx from 'clsx';

import { getSheetHandleDragHandlers } from '#components/bottom_sheet/get_sheet_handle_drag_handlers';
import { useKeepFocusInDialog } from '#components/bottom_sheet/use_keep_focus_in_dialog';
import { type SheetDragCore } from '#components/bottom_sheet/use_sheet_drag_core';
import { slotAttribute } from '#components/shared/ui_slot';
import { useLabels } from '#components/ui_provider/use_labels';

interface BottomSheetHandleProps {
	core: SheetDragCore;
	onTap: () => void;
	/** Wins over `closeLabel` and the `close` label. */
	handleLabel?: string;
	closeLabel?: string;
	unstyled: boolean;
}

/**
 * @internal the zone at the top of a sheet: tap it to dismiss, or drag it down.
 * A button for screen readers, out of the tab order since Escape covers the
 * keyboard.
 */
export function BottomSheetHandle({
	core,
	onTap,
	handleLabel,
	closeLabel,
	unstyled,
}: Readonly<BottomSheetHandleProps>) {
	const labels = useLabels();
	const handleRef = useKeepFocusInDialog<HTMLButtonElement>();

	return (
		<button
			ref={handleRef}
			type="button"
			tabIndex={-1}
			aria-label={handleLabel ?? closeLabel ?? labels.close}
			data-sheet-handle=""
			className="ms-flex ms-flex-shrink-0 ms-items-center ms-justify-center ms-w-full ms-h-6 ms-appearance-none ms-border-0 ms-bg-transparent ms-p-0 ms-touch-none"
			{...getSheetHandleDragHandlers(core, onTap)}
			{...slotAttribute('bottom-sheet-handle')}
		>
			<span
				aria-hidden="true"
				className={clsx(
					'ms-block ms-w-9 ms-h-1 ms-rounded-pill',
					!unstyled && 'ms-bg-border-strong'
				)}
				{...slotAttribute('bottom-sheet-handle-bar')}
			/>
		</button>
	);
}
