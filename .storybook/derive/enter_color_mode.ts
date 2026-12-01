import type { ColorMode } from '#theme/token_names.ts';

/** Puts the page in a colour mode the way an app does: the `dark` class on `<html>`. */
export function enterColorMode(mode: ColorMode): void {
	document.documentElement.classList.toggle('dark', mode === 'dark');
}
