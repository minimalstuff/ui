import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { ModalProvider } from '#components/modal_provider/modal_provider';
import { ControlledExample } from '#components/popover/examples/controlled.example';
import { FiltersExample } from '#components/popover/examples/filters.example';
import { InModalExample } from '#components/popover/examples/in_modal.example';
import { TallContentExample } from '#components/popover/examples/tall_content.example';
import {
	expectWithinViewport,
	getPortalScope,
	waitForDialogOpen,
} from '#testing/play_helpers.ts';

describe('Popover', () => {
	it('should close and return focus to the trigger when Escape is pressed', async () => {
		const { container } = render(<FiltersExample />);
		const body = getPortalScope(container);
		const trigger = screen.getByRole('button', { name: 'Display' });

		await userEvent.click(trigger);
		const dialog = await body.findByRole('dialog', {
			name: 'Display options',
		});
		await waitFor(() => expect(dialog).toHaveAttribute('data-state', 'open'));

		await userEvent.click(body.getByRole('radio', { name: 'Oldest' }));
		expect(dialog).toHaveAttribute('data-state', 'open');

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(dialog).not.toBeInTheDocument());
		expect(trigger).toHaveFocus();
	});

	it('should close the popover and keep the modal when Escape is pressed inside a modal', async () => {
		const { container } = render(
			<>
				<ModalProvider />
				<InModalExample />
			</>
		);
		const body = getPortalScope(container);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		await body.findByRole('dialog', { name: 'Settings' });
		await userEvent.click(body.getByRole('button', { name: 'Display' }));
		const popover = await body.findByRole('dialog', {
			name: 'Display options',
		});

		await userEvent.keyboard('{Escape}');

		await waitFor(() => expect(popover).not.toBeInTheDocument());
		expect(body.getByRole('dialog', { name: 'Settings' })).toBeInTheDocument();
	});

	it('should stay within the viewport when its content is taller than the viewport', async () => {
		const { container } = render(<TallContentExample />);
		const body = getPortalScope(container);

		await userEvent.click(screen.getByRole('button', { name: 'Display' }));
		const dialog = await body.findByRole('dialog', {
			name: 'Display options',
		});
		await waitForDialogOpen(dialog);
		await expectWithinViewport(dialog);

		const lastAction = body.getByRole('button', { name: 'Last action' });
		await userEvent.tab();
		await waitFor(() => expect(lastAction).toHaveFocus());
		await waitFor(() => expectWithinViewport(lastAction));
	});

	it('should report why each change happened when it is controlled', async () => {
		render(<ControlledExample />);

		await userEvent.click(screen.getByRole('button', { name: 'Display' }));
		await userEvent.keyboard('{Escape}');

		await waitFor(() =>
			expect(screen.getByRole('log', { name: 'Event log' })).toHaveTextContent(
				'onOpenChange(true, trigger) onOpenChange(false, escape)'
			)
		);
	});
});
