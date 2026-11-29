/**
 * The page's `<main>` element, made programmatically focusable (`tabindex="-1"`)
 * when it is not already, so a closing dialog can return focus to it.
 */
export function getMainElement(): HTMLElement | null {
	const main = document.querySelector('main');
	if (main && !main.hasAttribute('tabindex')) main.tabIndex = -1;
	return main;
}
