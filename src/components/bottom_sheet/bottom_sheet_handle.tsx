import clsx from 'clsx';

import { getSheetHandleDragHandlers } from '#components/bottom_sheet/get_sheet_handle_drag_handlers';
import { type SheetDragCore } from '#components/bottom_sheet/use_sheet_drag_core';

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
			className="flex flex-shrink-0 items-center justify-center h-6 touch-none"
			{...getSheetHandleDragHandlers(core)}
		>
			<span
				className={clsx(
					'block w-9 h-1 rounded-full',
					!unstyled && 'bg-gray-300 dark:bg-gray-600'
				)}
			/>
		</div>
	);
}
