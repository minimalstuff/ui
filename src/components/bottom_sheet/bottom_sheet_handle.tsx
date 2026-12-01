import clsx from 'clsx';

import { getSheetHandleDragHandlers } from '#components/bottom_sheet/get_sheet_handle_drag_handlers';
import { type SheetDragCore } from '#components/bottom_sheet/use_sheet_drag_core';
import { slotAttribute } from '#components/shared/ui_slot';

interface BottomSheetHandleProps {
	core: SheetDragCore;
	unstyled: boolean;
}

/**
 * @internal the decorative zone at the top of a sheet: drag it down with a
 * mouse or a pen to dismiss. Not focusable and hidden from assistive
 * technology, since the close button, Escape and the backdrop are the
 * non-drag alternatives.
 */
export function BottomSheetHandle({
	core,
	unstyled,
}: Readonly<BottomSheetHandleProps>) {
	return (
		<div
			aria-hidden="true"
			data-sheet-handle=""
			className="ms-flex ms-flex-shrink-0 ms-items-center ms-justify-center ms-h-6 ms-touch-none"
			{...getSheetHandleDragHandlers(core)}
			{...slotAttribute('bottom-sheet-handle')}
		>
			<span
				className={clsx(
					'ms-block ms-w-9 ms-h-1 ms-rounded-pill',
					!unstyled && 'ms-bg-border-strong'
				)}
				{...slotAttribute('bottom-sheet-handle-bar')}
			/>
		</div>
	);
}
