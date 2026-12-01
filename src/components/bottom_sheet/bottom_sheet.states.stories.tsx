import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { BOTTOM_SHEET_STATES } from '#components/bottom_sheet/bottom_sheet.states';
import { BOTTOM_SHEET_RADIUS_STATES } from '#components/bottom_sheet/bottom_sheet.states.radius';
import { Button } from '#components/button/button';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const OPEN_DIALOGS_SELECTOR = '[aria-modal="true"][data-state="open"]';
const DIALOGS_OPEN_TIMEOUT_MS = 10_000;
const EXPANDED_STATE_NAME = 'expanded';
const EXPAND_BUTTON_NAME = 'Full screen';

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
