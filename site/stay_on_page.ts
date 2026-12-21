import type { MouseEvent } from 'react';

/** Keeps a placeholder link of a docs render from rewriting the URL hash that holds the open tab. */
export function stayOnPage(event: MouseEvent): void {
	event.preventDefault();
}
