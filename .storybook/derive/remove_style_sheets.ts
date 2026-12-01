import { DERIVE_CHECK_STYLE_ATTRIBUTE } from '#storybook/derive/install_style_sheets.ts';

/** Removes every stylesheet `installStyleSheets` added. */
export function removeStyleSheets(): void {
	document
		.querySelectorAll(`[${DERIVE_CHECK_STYLE_ATTRIBUTE}]`)
		.forEach((element) => element.remove());
}
