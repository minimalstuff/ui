import { render, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import {
	BOTTOM_SHEET_STATES,
	type BottomSheetState,
} from '#components/bottom_sheet/bottom_sheet.states';
import { BOTTOM_SHEET_CENTERED_STATES } from '#components/bottom_sheet/bottom_sheet.states.centered';
import { BOTTOM_SHEET_HEADERLESS_STATES } from '#components/bottom_sheet/bottom_sheet.states.headerless';
import { BOTTOM_SHEET_RADIUS_STATES } from '#components/bottom_sheet/bottom_sheet.states.radius';
import { Button } from '#components/button/button';
import { HoldExitStyle } from '#storybook/states/hold_exit_style';
import type { StateManifest } from '#storybook/states/state_manifest.ts';
import { StatesGallery } from '#storybook/states/states_gallery';
import { publishDeclaredConditions } from '#storybook/style_check/publish_declared_conditions.ts';
import { readRenderedStateNames } from '#testing/read_rendered_states.ts';

const OPEN_DIALOGS_SELECTOR = '[aria-modal="true"][data-state="open"]';
const CLOSED_SHEET_SELECTOR = '[data-bottom-sheet][data-state=closed]';
const SHEET_HANDLE_SELECTOR = '[data-sheet-handle]';
const DIALOGS_OPEN_TIMEOUT_MS = 10_000;
const EXPANDED_STATE_NAME = 'open expanded';
const DRAG_STEP_COUNT = 5;
const DRAG_UP_DISTANCE_PX = 150;
const DRAG_DOWN_DISTANCE_PX = 100;

function ignoreClose(): void {}

function OpenedBottomSheet({ state }: Readonly<{ state: BottomSheetState }>) {
	const { label, hasFooter = false, isDismissible = true, ...defaults } = state;

	return (
		<BottomSheet
			{...defaults}
			isOpen
			onClose={ignoreClose}
			title={label}
			dismissible={isDismissible}
			footer={hasFooter ? <Button>Save</Button> : undefined}
		>
			<p>Content of the sheet.</p>
		</BottomSheet>
	);
}

function OpenedHeaderlessBottomSheet({
	state,
}: Readonly<{
	state: (typeof BOTTOM_SHEET_HEADERLESS_STATES.states)[number]['props'];
}>) {
	const { label, isDismissible = true, ...defaults } = state;

	return (
		<BottomSheet
			{...defaults}
			isOpen
			onClose={ignoreClose}
			aria-label={label}
			dismissible={isDismissible}
		>
			<p>Content of the sheet.</p>
		</BottomSheet>
	);
}

function DismissibleBottomSheet({
	isExpandable = false,
}: Readonly<{ isExpandable?: boolean }>) {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<BottomSheet
			isOpen={isOpen}
			onClose={() => setIsOpen(false)}
			title="Sheet"
			expandable={isExpandable}
		>
			<p>Content of the sheet.</p>
		</BottomSheet>
	);
}

function listStateNames<TProps>(manifest: StateManifest<TProps>): string[] {
	return manifest.states.map(({ name }) => name);
}

async function waitForEveryStateOpen<TProps>(
	manifest: StateManifest<TProps>
): Promise<void> {
	await waitFor(
		() =>
			expect(document.querySelectorAll(OPEN_DIALOGS_SELECTOR)).toHaveLength(
				manifest.states.length
			),
		{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
	);
}

async function dragHandleAndHold(distance: number): Promise<void> {
	await waitFor(
		() => expect(document.querySelector(OPEN_DIALOGS_SELECTOR)).not.toBeNull(),
		{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
	);
	const handle = document.querySelector<HTMLElement>(SHEET_HANDLE_SELECTOR);
	if (!handle) throw new Error('The sheet has no handle');
	const { left, top, width, height } = handle.getBoundingClientRect();
	const clientX = left + width / 2;
	const startY = top + height / 2;
	const pointerSteps = Array.from({ length: DRAG_STEP_COUNT }, (_, index) => ({
		target: handle,
		coords: {
			clientX,
			clientY: startY + ((index + 1) * distance) / DRAG_STEP_COUNT,
		},
	}));
	await userEvent.pointer([
		{
			keys: '[MouseLeft>]',
			target: handle,
			coords: { clientX, clientY: startY },
		},
		...pointerSteps,
	]);
}

describe('BottomSheet states', () => {
	it('should switch the expanded state to full screen when its full screen button is used', async () => {
		const { container } = render(
			<StatesGallery
				manifest={BOTTOM_SHEET_STATES}
				render={(state) => <OpenedBottomSheet state={state} />}
			/>
		);
		expect(readRenderedStateNames(container)).toEqual(
			listStateNames(BOTTOM_SHEET_STATES)
		);
		await waitForEveryStateOpen(BOTTOM_SHEET_STATES);
		const dialog = within(document.body).getByRole('dialog', {
			name: EXPANDED_STATE_NAME,
		});

		await userEvent.click(
			within(dialog).getByRole('button', { name: 'Full screen' })
		);

		expect(
			await within(dialog).findByRole('button', { name: 'Exit full screen' })
		).toBeVisible();
	});

	it('should show every top corner radius step at once', async () => {
		publishDeclaredConditions({ conditions: [{ viewportWidth: 700 }] });
		const { container } = render(
			<StatesGallery
				manifest={BOTTOM_SHEET_RADIUS_STATES}
				render={(state) => <OpenedBottomSheet state={state} />}
			/>
		);

		expect(readRenderedStateNames(container)).toEqual(
			listStateNames(BOTTOM_SHEET_RADIUS_STATES)
		);
		await waitForEveryStateOpen(BOTTOM_SHEET_RADIUS_STATES);
	});

	it('should show every sheet without a header at once', async () => {
		const { container } = render(
			<StatesGallery
				manifest={BOTTOM_SHEET_HEADERLESS_STATES}
				render={(state) => <OpenedHeaderlessBottomSheet state={state} />}
			/>
		);

		expect(readRenderedStateNames(container)).toEqual(
			listStateNames(BOTTOM_SHEET_HEADERLESS_STATES)
		);
		await waitForEveryStateOpen(BOTTOM_SHEET_HEADERLESS_STATES);
	});

	it('should show every centered sheet at once', async () => {
		publishDeclaredConditions({
			conditions: [{ viewportWidth: 360 }, { viewportWidth: 700 }],
		});
		const { container } = render(
			<StatesGallery
				manifest={BOTTOM_SHEET_CENTERED_STATES}
				render={(state) => <OpenedBottomSheet state={{ ...state }} />}
			/>
		);

		expect(readRenderedStateNames(container)).toEqual(
			listStateNames(BOTTOM_SHEET_CENTERED_STATES)
		);
		await waitForEveryStateOpen(BOTTOM_SHEET_CENTERED_STATES);
	});

	it('should keep the sheet on screen while it closes when the exit is held', async () => {
		publishDeclaredConditions({
			conditions: [{ motion: 'reduce' }, { motion: 'no-preference' }],
		});
		render(
			<>
				<HoldExitStyle selector={CLOSED_SHEET_SELECTOR} />
				<DismissibleBottomSheet />
			</>
		);

		await waitFor(
			() =>
				expect(document.querySelector(OPEN_DIALOGS_SELECTOR)).not.toBeNull(),
			{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
		);
		await userEvent.keyboard('{Escape}');

		await waitFor(() =>
			expect(document.querySelector(CLOSED_SHEET_SELECTOR)).not.toBeNull()
		);
	});

	it('should mark the sheet as growing while its handle is held after a drag up', async () => {
		publishDeclaredConditions({ conditions: [{}] });
		render(<DismissibleBottomSheet isExpandable />);

		await dragHandleAndHold(-DRAG_UP_DISTANCE_PX);

		await waitFor(() =>
			expect(
				document.querySelector('[data-bottom-sheet][data-dragging="grow"]')
			).not.toBeNull()
		);
	});

	it('should mark the sheet as dragging while its handle is held after a drag down', async () => {
		publishDeclaredConditions({ conditions: [{}] });
		render(<DismissibleBottomSheet />);

		await dragHandleAndHold(DRAG_DOWN_DISTANCE_PX);

		await waitFor(() =>
			expect(
				document.querySelector('[data-bottom-sheet][data-dragging=""]')
			).not.toBeNull()
		);
	});
});
