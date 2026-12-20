import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { AnnouncedAndDismissibleExample } from '#components/notice/examples/announced_and_dismissible.example';

describe('Notice', () => {
	it('should empty the same status region and hand focus back when dismissed', async () => {
		const user = userEvent.setup();
		render(<AnnouncedAndDismissibleExample />);
		const region = screen.getByRole('status');

		await user.click(screen.getByRole('button', { name: 'Dismiss' }));

		expect(region).toBeEmptyDOMElement();
		expect(
			screen.getByRole('button', { name: 'Show the notice' })
		).toHaveFocus();
	});

	it('should announce the message again in the same region once shown again', async () => {
		const user = userEvent.setup();
		render(<AnnouncedAndDismissibleExample />);
		const region = screen.getByRole('status');
		await user.click(screen.getByRole('button', { name: 'Dismiss' }));

		await user.click(screen.getByRole('button', { name: 'Show the notice' }));

		expect(screen.getByRole('status')).toBe(region);
		expect(region).toHaveTextContent('You are offline.');
	});
});
