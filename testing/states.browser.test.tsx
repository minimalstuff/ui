import { render, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { COMPONENT_DOCS } from '#site/registry/component_docs_registry.ts';
import { StatesGallery } from '#storybook/states/states_gallery';
import { waitForOverlayOpen } from '#testing/play_helpers.ts';
import {
	readEmptyStateNames,
	readRenderedStateNames,
} from '#testing/read_rendered_states.ts';

const OPEN_STATE_NAME_PREFIX = 'open';
const MENU_TRIGGER_SELECTOR = '[aria-haspopup="menu"]';
const CONTEXT_MENU_AREA_SELECTOR = '[data-ms-slot="context-menu"]';
const MENU_PANEL_SELECTOR = '[role="menu"][data-state]';
const MENU_OPEN_TIMEOUT_MS = 10_000;
const CONTEXT_MENU_AREA_OFFSET = 8;

function listOpenStates(container: Element): HTMLElement[] {
	return Array.from(
		container.querySelectorAll<HTMLElement>('[data-ms-state]')
	).filter((state) =>
		state.getAttribute('data-ms-state')?.startsWith(OPEN_STATE_NAME_PREFIX)
	);
}

async function openComboboxes(openStates: readonly HTMLElement[]) {
	for (const state of openStates) {
		const combobox = within(state).queryByRole('combobox');
		if (!combobox) continue;
		await userEvent.click(combobox);
		await userEvent.keyboard('{ArrowDown}');
	}
}

function openContextMenu(area: HTMLElement): void {
	const { left, top } = area.getBoundingClientRect();
	area.dispatchEvent(
		new MouseEvent('contextmenu', {
			bubbles: true,
			cancelable: true,
			clientX: left + CONTEXT_MENU_AREA_OFFSET,
			clientY: top + CONTEXT_MENU_AREA_OFFSET,
		})
	);
}

/** Opens every menu of the open states at once, which a pointer cannot do (the first panel's backdrop covers the other triggers). */
async function openMenus(openStates: readonly HTMLElement[]): Promise<void> {
	const triggers = openStates.flatMap((state) =>
		Array.from(state.querySelectorAll<HTMLElement>(MENU_TRIGGER_SELECTOR))
	);
	const areas = openStates.flatMap((state) =>
		Array.from(state.querySelectorAll<HTMLElement>(CONTEXT_MENU_AREA_SELECTOR))
	);
	const menuCount = triggers.length + areas.length;
	if (menuCount === 0) return;
	triggers.forEach((trigger) => trigger.click());
	areas.forEach(openContextMenu);
	await waitFor(
		() =>
			expect(document.querySelectorAll(MENU_PANEL_SELECTOR)).toHaveLength(
				menuCount
			),
		{ timeout: MENU_OPEN_TIMEOUT_MS }
	);
	await Promise.all(
		Array.from(document.querySelectorAll<HTMLElement>(MENU_PANEL_SELECTOR)).map(
			waitForOverlayOpen
		)
	);
}

describe('state manifests', () => {
	it.each(COMPONENT_DOCS)(
		'should render every state of the $name manifest',
		async ({ states, render: renderComponent }) => {
			const { container } = render(
				<StatesGallery manifest={states} render={renderComponent} />
			);

			expect(readRenderedStateNames(container)).toEqual(
				states.states.map(({ name }) => name)
			);
			expect(readEmptyStateNames(container)).toEqual([]);
			const openStates = listOpenStates(container);
			await openComboboxes(openStates);
			await openMenus(openStates);
		}
	);
});
