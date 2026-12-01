import { removeStyleSheets } from '#storybook/derive/remove_style_sheets.ts';

/** Removes the stylesheets a check installed, the colour mode class and the content of the body. */
export function resetDerivePage(): void {
	removeStyleSheets();
	document.documentElement.classList.remove('dark');
	document.body.replaceChildren();
}
