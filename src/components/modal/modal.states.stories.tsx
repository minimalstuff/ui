import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import { expect, waitFor } from 'storybook/test';

import { Button } from '#components/button/button';
import { Modal } from '#components/modal/modal';
import { MODAL_STATES } from '#components/modal/modal.states';
import { ModalFooter } from '#components/modal/modal_footer';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const OPEN_DIALOGS_SELECTOR = '[aria-modal="true"][data-state="open"]';
const DIALOGS_OPEN_TIMEOUT_MS = 10_000;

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
