import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Button } from '#components/button/button';
import { Modal, type ModalProps } from '#components/modal/modal';
import { MODAL_SHEET_STATES } from '#components/modal/modal.states.sheet';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { withViewport } from '#testing/browser_environment.ts';
import { HoldExitStyle } from '#testing/states/hold_exit_style.tsx';

const PHONE_VIEWPORT = { width: 320, height: 568 };
const OPEN_DIALOGS_SELECTOR = '[aria-modal="true"][data-state="open"]';
const CLOSED_SHEET_SELECTOR = '[data-phone-layout=sheet][data-state=closed]';
const DIALOGS_OPEN_TIMEOUT_MS = 10_000;

function ModalTrigger(props: Readonly<ModalProps>) {
	const handleOpen = () => {
		void Modal.call(props);
	};

	return <Button onClick={handleOpen}>Open modal</Button>;
}

describe('Modal sheet states', () => {
	it('should show every sheet variant at once when the viewport is a phone', async () => {
		await withViewport(PHONE_VIEWPORT, async () => {
			render(
				<>
					<ModalProvider />
					{MODAL_SHEET_STATES.states.map(({ name, props }) => {
						const { label, ...modalProps } = props;
						return (
							<ModalTrigger key={name} {...modalProps} title={label}>
								Content of the dialog.
							</ModalTrigger>
						);
					})}
				</>
			);

			for (const trigger of screen.getAllByRole('button')) {
				trigger.click();
			}

			await waitFor(
				() =>
					expect(document.querySelectorAll(OPEN_DIALOGS_SELECTOR)).toHaveLength(
						MODAL_SHEET_STATES.states.length
					),
				{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
			);
		});
	});

	it('should keep the sheet on screen while it closes when the exit is held', async () => {
		render(
			<>
				<ModalProvider />
				<HoldExitStyle selector={CLOSED_SHEET_SELECTOR} />
				<ModalTrigger title="Closing sheet" phoneLayout="sheet">
					Content of the dialog.
				</ModalTrigger>
			</>
		);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		await userEvent.click(
			await within(document.body).findByRole('button', { name: 'Close' })
		);

		await waitFor(() =>
			expect(document.querySelector(CLOSED_SHEET_SELECTOR)).not.toBeNull()
		);
	});
});
