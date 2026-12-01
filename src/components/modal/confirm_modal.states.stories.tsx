import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { ConfirmModal } from '#components/modal/confirm_modal';
import { CONFIRM_MODAL_STATES } from '#components/modal/confirm_modal.states';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const OPEN_DIALOGS_SELECTOR = '[aria-modal="true"][data-state="open"]';
const DIALOGS_OPEN_TIMEOUT_MS = 10_000;
const CONFIRMING_STATE_NAME = 'confirming';
const CONFIRM_BUTTON_NAME = 'Confirm';

type ConfirmModalStateProps =
	(typeof CONFIRM_MODAL_STATES.states)[number]['props'];

function waitForever(): Promise<void> {
	return new Promise(() => {});
}

function OpenedConfirmModal({
	state,
}: Readonly<{ state: ConfirmModalStateProps }>) {
	useEffect(() => {
		const {
			label,
			hasDescription = true,
			isLoading = false,
			...defaults
		} = state;
		void ConfirmModal.call({
			...defaults,
			onConfirm: isLoading ? waitForever : undefined,
			title: label,
			children: hasDescription ? 'This cannot be undone.' : undefined,
		});
	}, [state]);

	return <span className="text-xs">opens a confirmation</span>;
}

const meta = {
	title: 'Components/ConfirmModal/States',
	tags: ['!dev', '!autodocs'],
	parameters: { skipGlobalModalRoot: true },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<>
			<ModalProvider />
			<StatesGallery
				manifest={CONFIRM_MODAL_STATES}
				render={(state) => <OpenedConfirmModal state={state} />}
			/>
		</>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, CONFIRM_MODAL_STATES);
		await waitFor(
			() =>
				expect(document.querySelectorAll(OPEN_DIALOGS_SELECTOR)).toHaveLength(
					CONFIRM_MODAL_STATES.states.length
				),
			{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
		);
		const dialog = within(canvasElement.ownerDocument.body).getByRole(
			'alertdialog',
			{ name: CONFIRMING_STATE_NAME }
		);
		await userEvent.click(
			within(dialog).getByRole('button', { name: CONFIRM_BUTTON_NAME })
		);
	},
};
