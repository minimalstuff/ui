import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { ConfirmModal } from '#components/modal/confirm_modal';
import { AsyncConfirmExample } from '#components/modal/examples/async_confirm.example';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { expectFocusOn } from '#testing/play_helpers.ts';

describe('ConfirmModal', () => {
	it('should be described by its body, start focus on Cancel and stay inside while it loads when Enter confirms', async () => {
		render(
			<>
				<ModalProvider />
				<AsyncConfirmExample />
			</>
		);
		const body = within(document.body);

		await userEvent.click(screen.getByRole('button', { name: 'Open confirm' }));
		const alertDialog = await body.findByRole('alertdialog', {
			name: 'Confirm action',
		});
		const describedById = alertDialog.getAttribute('aria-describedby');
		expect(document.getElementById(describedById ?? '')).toHaveTextContent(
			'Modal content goes here.'
		);
		await expectFocusOn(body.getByRole('button', { name: 'Cancel' }));

		await userEvent.tab();
		await expectFocusOn(body.getByRole('button', { name: 'Confirm' }));

		await userEvent.keyboard('{Enter}');
		const loadingButton = body.getByRole('button', { name: 'Confirm Loading' });
		await expectFocusOn(loadingButton);
		expect(loadingButton).toHaveAttribute('aria-disabled', 'true');
		await userEvent.tab();
		expect(alertDialog.contains(document.activeElement)).toBe(true);

		await waitFor(() => expect(body.queryByRole('alertdialog')).toBeNull());
	});

	it('should wrap a word longer than the dialog instead of scrolling sideways', async () => {
		render(<ModalProvider />);
		act(() => {
			void ConfirmModal.call({
				title: 'Delete the booking',
				children: `Booked for ${'LongName'.repeat(25)}.`,
			});
		});

		const content = await screen.findByText(/^Booked for/);
		expect(content.scrollWidth).toBe(content.clientWidth);

		await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
		await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
	});
});
