import { expect, userEvent, waitFor, within } from 'storybook/test';

/** The enter transition starts from a requestAnimationFrame, which a starved CPU delays well past the default `asyncUtilTimeout`. */
const DIALOG_OPEN_TIMEOUT_MS = 10_000;

/** Asserts that `element` currently holds document focus. */
async function expectFocusOn(element: Element): Promise<void> {
	await expect(element.ownerDocument.activeElement).toBe(element);
}

/** Scopes queries to `document.body`, for content rendered through a portal (e.g. `Modal`, `ConfirmModal`) rather than into `canvasElement`. */
export function getPortalScope(
	canvasElement: Element
): ReturnType<typeof within> {
	return within(canvasElement.ownerDocument.body);
}

function isFullyOpaque(element: HTMLElement): boolean {
	return getComputedStyle(element).opacity === '1';
}

/** Waits until `dialog` and all its ancestors are fully opaque, i.e. its open transition is over. */
export async function waitForDialogOpen(dialog: HTMLElement): Promise<void> {
	const chain: HTMLElement[] = [];
	for (let node: HTMLElement | null = dialog; node; node = node.parentElement) {
		chain.push(node);
	}
	await waitFor(
		async () => {
			await expect(chain.every(isFullyOpaque)).toBe(true);
		},
		{ timeout: DIALOG_OPEN_TIMEOUT_MS }
	);
}

/** Waits until `query` finds nothing. Unlike `waitForElementToBeRemoved` it also passes when the element is already gone, which happens when the exit timer fires before the first poll. */
export async function waitForRemoval(
	query: () => HTMLElement | null
): Promise<void> {
	await waitFor(async () => {
		await expect(query()).not.toBeInTheDocument();
	});
}

/** Waits until `overlay` (a tooltip or menu) reports `data-state="open"`. A tooltip is mounted before it is visible, and its Escape handler is only attached once visible, so a key pressed in between is silently lost. */
export async function waitForOverlayOpen(overlay: HTMLElement): Promise<void> {
	await waitFor(async () => {
		await expect(overlay).toHaveAttribute('data-state', 'open');
	});
}

/** Waits until `menu` is open and holds focus on its first item, so the keys a play sends next reach it. */
async function waitForMenuReady(menu: HTMLElement): Promise<void> {
	await waitForOverlayOpen(menu);
	const [firstItem] = within(menu).getAllByRole('menuitem');
	await waitFor(() => expectFocusOn(firstItem));
}

/** Opens the menu named `name` by clicking `trigger`, and returns it once it is ready (see `waitForMenuReady`). */
export async function openMenu(
	trigger: HTMLElement,
	name: string
): Promise<HTMLElement> {
	const scope = getPortalScope(trigger);
	await userEvent.click(trigger);
	const menu = await scope.findByRole('menu', { name });
	await waitForMenuReady(menu);
	return menu;
}
