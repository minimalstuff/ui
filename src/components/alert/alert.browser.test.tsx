import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { DismissibleExample } from '#components/alert/examples/dismissible.example';
import { DynamicErrorExample } from '#components/alert/examples/dynamic_error.example';
import { LongTextExample } from '#components/alert/examples/long_text.example';
import { UnstyledExample } from '#components/alert/examples/unstyled.example';

const MINIMUM_TARGET_SIZE_PX = 24;

type CloseButtonReach = {
	isHitAtItsCenter: boolean;
	width: number;
	height: number;
};

function measureCloseButtonReach(closeButton: HTMLElement): CloseButtonReach {
	const { left, top, width, height } = closeButton.getBoundingClientRect();
	const hit = document.elementFromPoint(left + width / 2, top + height / 2);

	return { isHitAtItsCenter: closeButton.contains(hit), width, height };
}

function isReachable(reach: Readonly<CloseButtonReach>): boolean {
	return (
		reach.isHitAtItsCenter &&
		reach.width >= MINIMUM_TARGET_SIZE_PX &&
		reach.height >= MINIMUM_TARGET_SIZE_PX
	);
}

describe('Alert', () => {
	it('should show an announced alert with its action when the save fails', async () => {
		render(<DynamicErrorExample />);
		expect(screen.queryByRole('alert')).toBeNull();

		await userEvent.click(screen.getByRole('button', { name: 'Save' }));

		const alert = await screen.findByRole('alert');
		expect(alert).toHaveTextContent('Could not save');
		expect(within(alert).getByRole('button', { name: 'Retry' })).toBeVisible();
	});

	it('should move focus to the heading when the alert is dismissed', async () => {
		render(<DismissibleExample />);
		const closeButton = screen.getByRole('button', { name: 'Close' });
		expect(isReachable(measureCloseButtonReach(closeButton))).toBe(true);

		await userEvent.click(closeButton);

		await waitFor(() => expect(screen.queryByText('Maintenance')).toBeNull());
		expect(
			screen.getByRole('heading', { name: 'Notifications' })
		).toHaveFocus();
	});

	it('should wrap a long text inside the alert and keep the close button reachable', () => {
		render(<LongTextExample />);

		const closeButton = screen.getByRole('button', { name: 'Close' });

		expect(isReachable(measureCloseButtonReach(closeButton))).toBe(true);
		const alertBox = closeButton.parentElement as HTMLElement;
		expect(alertBox.scrollWidth).toBeLessThanOrEqual(alertBox.clientWidth);
	});

	it('should keep the close button of an unstyled alert reachable', () => {
		render(<UnstyledExample />);

		const reach = measureCloseButtonReach(
			screen.getByRole('button', { name: 'Close' })
		);

		expect(isReachable(reach)).toBe(true);
	});
});
