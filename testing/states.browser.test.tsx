import { render, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { ModalProvider } from '#components/modal_provider/modal_provider';
import { COMPONENT_DOCS } from '#site/registry/component_docs_registry.ts';
import { waitForOverlayOpen } from '#testing/play_helpers.ts';
import {
	readEmptyStateNames,
	readRenderedStateNames,
} from '#testing/read_rendered_states.ts';
import { StatesGallery } from '#testing/states/states_gallery.tsx';

const OPEN_STATE_NAME_PREFIX = 'open';
const OVERLAY_TRIGGER_SELECTOR =
	'[aria-haspopup="menu"], [aria-haspopup="dialog"]';
const CONTEXT_MENU_AREA_SELECTOR = '[data-ms-slot="context-menu"]';
const TOOLTIP_COMPONENT_NAME = 'Tooltip';
const CONFIRM_MODAL_COMPONENT_NAME = 'ConfirmModal';
const LOADING_CONFIRMATION_NAME = 'open confirming';
const TOOLTIP_TRIGGER_SELECTOR = '[data-ms-slot="tooltip"]';
const OPEN_TOOLTIP_SELECTOR = '[role="tooltip"][data-state="open"]';
const OVERLAY_PANEL_SELECTOR =
	'[role="menu"][data-state], [role="dialog"][data-state], [role="alertdialog"][data-state]';
const OVERLAY_OPEN_TIMEOUT_MS = 10_000;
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

function listElements(
	openStates: readonly HTMLElement[],
	selector: string
): HTMLElement[] {
	return openStates.flatMap((state) =>
		Array.from(state.querySelectorAll<HTMLElement>(selector))
	);
}

function showTooltip(trigger: HTMLElement): void {
	trigger.dispatchEvent(
		new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' })
	);
}

async function openTooltips(openStates: readonly HTMLElement[]): Promise<void> {
	const triggers = listElements(openStates, TOOLTIP_TRIGGER_SELECTOR);
	if (triggers.length === 0) return;
	triggers.forEach(showTooltip);
	await waitFor(
		() =>
			expect(document.querySelectorAll(OPEN_TOOLTIP_SELECTOR)).toHaveLength(
				triggers.length
			),
		{ timeout: OVERLAY_OPEN_TIMEOUT_MS }
	);
}

/** Opens every menu, popover and modal of the open states at once, which a pointer cannot do (the first panel's backdrop covers the other triggers). */
async function openOverlays(openStates: readonly HTMLElement[]): Promise<void> {
	const triggers = listElements(openStates, OVERLAY_TRIGGER_SELECTOR);
	const areas = listElements(openStates, CONTEXT_MENU_AREA_SELECTOR);
	const overlayCount = triggers.length + areas.length;
	if (overlayCount === 0) return;
	triggers.forEach((trigger) => trigger.click());
	areas.forEach(openContextMenu);
	await waitFor(
		() =>
			expect(document.querySelectorAll(OVERLAY_PANEL_SELECTOR)).toHaveLength(
				overlayCount
			),
		{ timeout: OVERLAY_OPEN_TIMEOUT_MS }
	);
	await Promise.all(
		Array.from(
			document.querySelectorAll<HTMLElement>(OVERLAY_PANEL_SELECTOR)
		).map(waitForOverlayOpen)
	);
}

async function startLoadingConfirmation(): Promise<void> {
	const dialog = within(document.body).getByRole('alertdialog', {
		name: LOADING_CONFIRMATION_NAME,
	});
	await userEvent.click(
		within(dialog).getByRole('button', { name: 'Confirm' })
	);
}

describe('state manifests', () => {
	it.each(COMPONENT_DOCS)(
		'should render every state of the $name manifest',
		async ({ name, states, render: renderComponent }) => {
			const { container } = render(
				<>
					<ModalProvider />
					<StatesGallery manifest={states} render={renderComponent} />
				</>
			);

			expect(readRenderedStateNames(container)).toEqual(
				states.states.map(({ name }) => name)
			);
			expect(readEmptyStateNames(container)).toEqual([]);
			const openStates = listOpenStates(container);
			await openComboboxes(openStates);
			await openOverlays(openStates);
			if (name === TOOLTIP_COMPONENT_NAME) await openTooltips(openStates);
			if (name === CONFIRM_MODAL_COMPONENT_NAME)
				await startLoadingConfirmation();
		}
	);
});
