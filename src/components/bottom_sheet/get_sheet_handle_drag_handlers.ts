import { type MouseEvent, type PointerEvent } from 'react';

import { type SheetDragCore } from '#components/bottom_sheet/use_sheet_drag_core';

interface SheetHandleHandlers {
	onPointerDown: (event: PointerEvent<HTMLButtonElement>) => void;
	onPointerMove: (event: PointerEvent<HTMLButtonElement>) => void;
	onPointerUp: (event: PointerEvent<HTMLButtonElement>) => void;
	onPointerCancel: () => void;
	onMouseDown: (event: MouseEvent<HTMLButtonElement>) => void;
	onClick: (event: MouseEvent<HTMLButtonElement>) => void;
}

/**
 * @internal the handlers of the sheet's handle. The primary pointer is captured
 * so the drag keeps following it outside the handle, and the shared core decides
 * between closing and springing back. The click that follows a drag is not a
 * tap; a click with no `detail` comes from assistive technology or a script,
 * never from the end of a drag. A press leaves focus where it is, since the
 * handle goes away when a drag expands the sheet.
 */
export function getSheetHandleDragHandlers(
	core: Readonly<SheetDragCore>,
	onTap: () => void
): SheetHandleHandlers {
	const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
		if (!event.isPrimary) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		core.begin(event.clientY);
	};

	const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) =>
		core.track(event.clientY);

	const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) =>
		core.release(event.clientY);

	const handleMouseDown = (event: MouseEvent<HTMLButtonElement>) =>
		event.preventDefault();

	const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
		const wasDragged = core.consumeWasDragged();
		if (wasDragged && event.detail > 0) return;
		onTap();
	};

	return {
		onPointerDown: handlePointerDown,
		onPointerMove: handlePointerMove,
		onPointerUp: handlePointerUp,
		onPointerCancel: core.cancel,
		onMouseDown: handleMouseDown,
		onClick: handleClick,
	};
}
