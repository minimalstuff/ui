import { type RefObject, useEffect, useEffectEvent } from 'react';

import { hasOpenModal } from '#components/modal/modal_stack';

function isEscapeInsidePanel(
	event: KeyboardEvent,
	panel: HTMLElement
): boolean {
	return (
		event.key === 'Escape' &&
		event.target instanceof Node &&
		panel.contains(event.target)
	);
}

function shouldCloseOnKey(event: KeyboardEvent): boolean {
	return !event.defaultPrevented && !event.isComposing && !hasOpenModal();
}

/**
 * Closes the panel on Escape pressed inside it. The listener is native, on
 * `document` in the bubble phase, and only acts on events whose target sits in
 * the panel's DOM: it runs after React's root-delegated handlers, so a widget
 * inside the panel that consumes Escape (a combobox closing its listbox) has
 * already called `preventDefault()`. React's `onKeyDown` is not used because it
 * also receives events bubbling through portals, so Escape pressed in a
 * `Drawer` or `BottomSheet` rendered inside the panel's React tree would close
 * the panel too.
 */
export function useSidePanelEscape(
	panelRef: RefObject<HTMLElement | null>,
	isOpen: boolean,
	onClose: () => void
): void {
	const requestClose = useEffectEvent(onClose);

	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			const panel = panelRef.current;
			if (!panel || !isEscapeInsidePanel(event, panel)) return;
			if (shouldCloseOnKey(event)) requestClose();
		};

		document.addEventListener('keydown', handleKeyDown);
		return () => document.removeEventListener('keydown', handleKeyDown);
	}, [panelRef, isOpen]);
}
