import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { BOTTOM_SHEET_STATES } from '#components/bottom_sheet/bottom_sheet.states';
import { BOTTOM_SHEET_CENTERED_STATES } from '#components/bottom_sheet/bottom_sheet.states.centered';
import { BOTTOM_SHEET_HEADERLESS_STATES } from '#components/bottom_sheet/bottom_sheet.states.headerless';
import { BOTTOM_SHEET_RADIUS_STATES } from '#components/bottom_sheet/bottom_sheet.states.radius';
import { Button } from '#components/button/button';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { HoldExitStyle } from '#storybook/states/hold_exit_style';
import { StatesGallery } from '#storybook/states/states_gallery';

const OPEN_DIALOGS_SELECTOR = '[aria-modal="true"][data-state="open"]';
const DIALOGS_OPEN_TIMEOUT_MS = 10_000;
const EXPANDED_STATE_NAME = 'expanded';
const EXPAND_BUTTON_NAME = 'Full screen';
const CLOSED_SHEET_SELECTOR = '[data-bottom-sheet][data-state="closed"]';
const SHEET_HANDLE_SELECTOR = '[data-sheet-handle]';
const SHEET_EXIT_SELECTOR = '[data-bottom-sheet][data-state=closed]';
const DRAG_STEP_COUNT = 5;
const DRAG_UP_DISTANCE_PX = 150;
const DRAG_DOWN_DISTANCE_PX = 100;

type BottomSheetStateProps =
	(typeof BOTTOM_SHEET_STATES.states)[number]['props'];

function ignoreClose(): void {}

function OpenedBottomSheet({
	state,
}: Readonly<{ state: BottomSheetStateProps }>) {
	const { label, hasFooter = false, isDismissible = true, ...defaults } = state;

	return (
		<>
			<span className="text-xs">opens a sheet</span>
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
		</>
	);
}

const meta = {
	title: 'Components/BottomSheet/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={BOTTOM_SHEET_STATES}
			render={(state) => <OpenedBottomSheet state={state} />}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, BOTTOM_SHEET_STATES);
		await waitFor(
			() =>
				expect(document.querySelectorAll(OPEN_DIALOGS_SELECTOR)).toHaveLength(
					BOTTOM_SHEET_STATES.states.length
				),
			{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
		);
		const body = within(canvasElement.ownerDocument.body);
		const dialog = body.getByRole('dialog', { name: EXPANDED_STATE_NAME });
		await userEvent.click(
			within(dialog).getByRole('button', { name: EXPAND_BUTTON_NAME })
		);
		await waitFor(() =>
			expect(
				within(dialog).getByRole('button', { name: 'Exit full screen' })
			).toBeTruthy()
		);
	},
};

export const RadiusSteps: Story = {
	parameters: { styleCheck: { conditions: [{ viewportWidth: 700 }] } },
	render: () => (
		<StatesGallery
			manifest={BOTTOM_SHEET_RADIUS_STATES}
			render={(state) => <OpenedBottomSheet state={state} />}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, BOTTOM_SHEET_RADIUS_STATES);
		await waitFor(
			() =>
				expect(document.querySelectorAll(OPEN_DIALOGS_SELECTOR)).toHaveLength(
					BOTTOM_SHEET_RADIUS_STATES.states.length
				),
			{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
		);
	},
};

export const HeaderlessStates: Story = {
	render: () => (
		<StatesGallery
			manifest={BOTTOM_SHEET_HEADERLESS_STATES}
			render={({ label, isDismissible = true, ...defaults }) => (
				<>
					<span className="text-xs">opens a sheet</span>
					<BottomSheet
						{...defaults}
						isOpen
						onClose={ignoreClose}
						aria-label={label}
						dismissible={isDismissible}
					>
						<p>Content of the sheet.</p>
					</BottomSheet>
				</>
			)}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, BOTTOM_SHEET_HEADERLESS_STATES);
		await waitFor(
			() =>
				expect(document.querySelectorAll(OPEN_DIALOGS_SELECTOR)).toHaveLength(
					BOTTOM_SHEET_HEADERLESS_STATES.states.length
				),
			{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
		);
	},
};

export const CenteredStates: Story = {
	parameters: {
		styleCheck: {
			conditions: [{ viewportWidth: 360 }, { viewportWidth: 700 }],
		},
	},
	render: () => (
		<StatesGallery
			manifest={BOTTOM_SHEET_CENTERED_STATES}
			render={({ label, ...defaults }) => (
				<>
					<span className="text-xs">opens a sheet</span>
					<BottomSheet {...defaults} isOpen onClose={ignoreClose} title={label}>
						<p>Content of the sheet.</p>
					</BottomSheet>
				</>
			)}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, BOTTOM_SHEET_CENTERED_STATES);
		await waitFor(
			() =>
				expect(document.querySelectorAll(OPEN_DIALOGS_SELECTOR)).toHaveLength(
					BOTTOM_SHEET_CENTERED_STATES.states.length
				),
			{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
		);
	},
};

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

export const SheetClosing: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: {
		styleCheck: {
			conditions: [{ motion: 'reduce' }, { motion: 'no-preference' }],
		},
	},
	render: () => (
		<>
			<HoldExitStyle selector={SHEET_EXIT_SELECTOR} />
			<DismissibleBottomSheet />
		</>
	),
	play: async () => {
		await waitFor(
			() =>
				expect(document.querySelector(OPEN_DIALOGS_SELECTOR)).not.toBeNull(),
			{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
		);
		await userEvent.keyboard('{Escape}');
		await waitFor(() =>
			expect(document.querySelector(CLOSED_SHEET_SELECTOR)).not.toBeNull()
		);
	},
};

async function dragHandleAndHold(
	canvasElement: HTMLElement,
	distance: number
): Promise<void> {
	await waitFor(
		() => expect(document.querySelector(OPEN_DIALOGS_SELECTOR)).not.toBeNull(),
		{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
	);
	const handle = canvasElement.ownerDocument.querySelector<HTMLElement>(
		SHEET_HANDLE_SELECTOR
	);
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

export const DraggingUp: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: { styleCheck: { conditions: [{}] } },
	render: () => <DismissibleBottomSheet isExpandable />,
	play: async ({ canvasElement }) => {
		await dragHandleAndHold(canvasElement, -DRAG_UP_DISTANCE_PX);
		await waitFor(() =>
			expect(
				document.querySelector('[data-bottom-sheet][data-dragging="grow"]')
			).not.toBeNull()
		);
	},
};

export const DraggingDown: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: { styleCheck: { conditions: [{}] } },
	render: () => <DismissibleBottomSheet />,
	play: async ({ canvasElement }) => {
		await dragHandleAndHold(canvasElement, DRAG_DOWN_DISTANCE_PX);
		await waitFor(() =>
			expect(
				document.querySelector('[data-bottom-sheet][data-dragging=""]')
			).not.toBeNull()
		);
	},
};
