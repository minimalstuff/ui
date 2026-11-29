import { type PointerEvent } from 'react';

import { type SheetDragCore } from '#components/bottom_sheet/use_sheet_drag_core';

interface SheetHandleDragHandlers {
	onPointerDown: (event: PointerEvent<HTMLDivElement>) => void;
	onPointerMove: (event: PointerEvent<HTMLDivElement>) => void;
	onPointerUp: (event: PointerEvent<HTMLDivElement>) => void;
	onPointerCancel: () => void;
}

/**
 * @internal pointer handlers of the sheet's handle: the primary pointer is
 * captured so the drag keeps following it outside the handle, and the shared
 * core decides between closing and springing back.
 */
export function getSheetHandleDragHandlers(
	core: Readonly<SheetDragCore>
): SheetHandleDragHandlers {
	const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
		if (!event.isPrimary) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		core.begin(event.clientY);
	};

	const handlePointerMove = (event: PointerEvent<HTMLDivElement>) =>
		core.track(event.clientY);

	const handlePointerUp = (event: PointerEvent<HTMLDivElement>) =>
		core.release(event.clientY);

	return {
		onPointerDown: handlePointerDown,
		onPointerMove: handlePointerMove,
		onPointerUp: handlePointerUp,
		onPointerCancel: core.cancel,
	};
}
