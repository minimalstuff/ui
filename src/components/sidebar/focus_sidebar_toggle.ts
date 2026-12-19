import { getMainElement } from '#components/shared/get_main_element';

/** Focuses the first `SidebarToggle` outside the column that can take focus, else `<main>`. */
export function focusSidebarToggle(
	sidebarId: string,
	column: HTMLElement
): void {
	const toggles = document.querySelectorAll<HTMLElement>(
		`[data-ms-slot="sidebar-toggle"][aria-controls="${sidebarId}"]`
	);
	for (const toggle of toggles) {
		if (column.contains(toggle)) continue;
		toggle.focus({ preventScroll: true });
		if (document.activeElement === toggle) return;
	}
	getMainElement()?.focus({ preventScroll: true });
}
