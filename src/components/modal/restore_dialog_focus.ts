import { focusFirstAvailable } from '#components/modal/focus_first_available';
import { canReclaimFocus } from '#components/shared/can_reclaim_focus';

const CLOSING_DIALOG_SELECTOR =
	'[role=dialog][inert], [role=alertdialog][inert]';

type RestoreDialogFocusParams = {
	dialogRoot: HTMLElement | null;
	openers: readonly (HTMLElement | null | undefined)[];
	getFocusFallback: (() => HTMLElement | null) | undefined;
};

function isInClosingDialog(element: HTMLElement | null | undefined): boolean {
	return Boolean(element?.closest(CLOSING_DIALOG_SELECTOR));
}

/**
 * Gives focus back when a dialog closes: to the first opener that takes it,
 * else to the fallback. Focus already moved elsewhere in the page stays there.
 * When an opener sits in a dialog that is closing too, the fallback waits for
 * that dialog to restore focus first, since a dialog nested in another one
 * restores before it.
 */
export function restoreDialogFocus({
	dialogRoot,
	openers,
	getFocusFallback,
}: Readonly<RestoreDialogFocusParams>): void {
	if (!canReclaimFocus(dialogRoot)) return;
	if (focusFirstAvailable(openers.map((opener) => () => opener))) return;
	const focusFallback = () => {
		if (!canReclaimFocus(dialogRoot)) return;
		focusFirstAvailable([() => getFocusFallback?.()]);
	};
	if (openers.some(isInClosingDialog)) queueMicrotask(focusFallback);
	else focusFallback();
}
