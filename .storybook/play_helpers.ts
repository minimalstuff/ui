import { expect, waitFor, within } from 'storybook/test';

/** Scopes queries to `document.body`, for content rendered through a portal (e.g. `Modal`, `ConfirmModal`) rather than into `canvasElement`. */
export function getPortalScope(
	canvasElement: Element
): ReturnType<typeof within> {
	return within(canvasElement.ownerDocument.body);
}

/** Waits until `overlay` (a tooltip or menu) reports `data-state="open"`. A tooltip is mounted before it is visible, and its Escape handler is only attached once visible, so a key pressed in between is silently lost. */
export async function waitForOverlayOpen(overlay: HTMLElement): Promise<void> {
	await waitFor(async () => {
		await expect(overlay).toHaveAttribute('data-state', 'open');
	});
}
