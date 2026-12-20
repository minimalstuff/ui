import { CONTENT_ID } from '#site/shell/content_id.ts';

export function focusContent(): void {
	document.getElementById(CONTENT_ID)?.focus();
}
