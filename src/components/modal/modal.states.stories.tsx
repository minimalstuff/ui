import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { Modal } from '#components/modal/modal';
import { MODAL_STATES } from '#components/modal/modal.states';
import { MODAL_SHEET_STATES } from '#components/modal/modal.states.sheet';
import { ModalFooter } from '#components/modal/modal_footer';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const OPEN_DIALOGS_SELECTOR = '[aria-modal="true"][data-state="open"]';
const DIALOGS_OPEN_TIMEOUT_MS = 10_000;
const CLOSE_BUTTON_NAME = 'Close';
const CLOSED_DIALOG_SELECTOR = '[aria-modal="true"][data-state="closed"]';
const PAUSED_EXIT_STYLE = [
	'@keyframes ms-hold-closing-modal{from{outline-width:0}to{outline-width:0}}',
	'[data-phone-layout=sheet][data-state=closed]{transition:none !important;animation:ms-hold-closing-modal 600s linear infinite !important}',
].join('');
const CLOSING_SHEET_STATE: ModalStateProps = {
	label: 'closing sheet',
	phoneLayout: 'sheet',
};

type ModalStateProps = (typeof MODAL_STATES.states)[number]['props'];

function OpenedModal({ state }: Readonly<{ state: ModalStateProps }>) {
	useEffect(() => {
		const {
			label,
			hasTitle = true,
			hasFooter = false,
			isDismissible = true,
			isAlert = false,
			...defaults
		} = state;
		const accessibleName = hasTitle
			? { title: label }
			: { 'aria-label': label };
		void Modal.call({
			...defaults,
			...accessibleName,
			dismissible: isDismissible,
			role: isAlert ? 'alertdialog' : 'dialog',
			children: (
				<>
					<p>Content of the dialog.</p>
					{hasFooter && (
						<ModalFooter>
							<Button>Save</Button>
						</ModalFooter>
					)}
				</>
			),
		});
	}, [state]);

	return <span className="text-xs">opens a modal</span>;
}

const meta = {
	title: 'Components/Modal/States',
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
				manifest={MODAL_STATES}
				render={(state) => <OpenedModal state={state} />}
			/>
		</>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, MODAL_STATES);
		await waitFor(
			() =>
				expect(document.querySelectorAll(OPEN_DIALOGS_SELECTOR)).toHaveLength(
					MODAL_STATES.states.length
				),
			{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
		);
	},
};

export const SheetVariants: Story = {
	parameters: {
		styleCheck: {
			conditions: [{ viewportWidth: 360 }, { viewportWidth: 700 }],
		},
	},
	render: () => (
		<>
			<ModalProvider />
			<StatesGallery
				manifest={MODAL_SHEET_STATES}
				render={(state) => <OpenedModal state={state} />}
			/>
		</>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, MODAL_SHEET_STATES);
		await waitFor(
			() =>
				expect(document.querySelectorAll(OPEN_DIALOGS_SELECTOR)).toHaveLength(
					MODAL_SHEET_STATES.states.length
				),
			{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
		);
	},
};

export const SheetClosing: Story = {
	parameters: {
		styleCheck: {
			conditions: [{ viewportWidth: 360, motion: 'no-preference' }],
		},
	},
	render: () => (
		<>
			<style>{PAUSED_EXIT_STYLE}</style>
			<ModalProvider />
			<OpenedModal state={CLOSING_SHEET_STATE} />
		</>
	),
	play: async ({ canvasElement }) => {
		const body = within(canvasElement.ownerDocument.body);
		const closeButton = await body.findByRole('button', {
			name: CLOSE_BUTTON_NAME,
		});
		await userEvent.click(closeButton);
		await waitFor(() =>
			expect(document.querySelector(CLOSED_DIALOG_SELECTOR)).not.toBeNull()
		);
	},
};
