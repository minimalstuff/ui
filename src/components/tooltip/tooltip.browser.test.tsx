import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { ClickToCopyExample } from '#components/tooltip/examples/click_to_copy.example';
import { DescribeChildExample } from '#components/tooltip/examples/describe_child.example';
import { InsideLandmarkExample } from '#components/tooltip/examples/inside_landmark.example';
import { OnIconButtonExample } from '#components/tooltip/examples/on_icon_button.example';
import { OwnDescriptionExample } from '#components/tooltip/examples/own_description.example';
import { UnstyledExample } from '#components/tooltip/examples/unstyled.example';
import {
	expectFocusOn,
	getPortalScope,
	waitForOverlayOpen,
} from '#testing/play_helpers.ts';

describe('Tooltip', () => {
	it('should show on focus, describe the trigger and hide on Escape when the trigger is an icon button', async () => {
		const { container } = render(<OnIconButtonExample />);
		const body = getPortalScope(container);
		const trigger = screen.getByRole('button', { name: 'Delete' });

		await userEvent.tab();
		await expectFocusOn(trigger);

		const tooltip = await body.findByRole('tooltip');
		await waitForOverlayOpen(tooltip);
		await waitFor(() =>
			expect(trigger).toHaveAttribute('aria-describedby', tooltip.id)
		);

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('tooltip')).toBeNull());
		await expectFocusOn(trigger);
	});

	it('should keep the own description of the trigger when the tooltip shows', async () => {
		const { container } = render(<OwnDescriptionExample />);
		const body = getPortalScope(container);
		const trigger = screen.getByRole('button', { name: 'Delete' });

		await userEvent.tab();
		await expectFocusOn(trigger);

		const tooltip = await body.findByRole('tooltip');
		await waitForOverlayOpen(tooltip);
		await waitFor(() => {
			const describedBy = trigger.getAttribute('aria-describedby');
			expect(describedBy).toContain('delete-hint');
			expect(describedBy).toContain(tooltip.id);
		});

		await userEvent.keyboard('{Escape}');
		await waitFor(() =>
			expect(trigger).toHaveAttribute('aria-describedby', 'delete-hint')
		);
	});

	it('should describe the trigger only when the text differs from its name', async () => {
		const { container } = render(<DescribeChildExample />);
		const body = getPortalScope(container);

		await userEvent.tab();
		const sameName = screen.getByRole('button', { name: 'Delete' });
		await expectFocusOn(sameName);
		await body.findByRole('tooltip', { name: 'Delete' });
		expect(sameName).not.toHaveAttribute('aria-describedby');

		await userEvent.tab();
		const differentName = screen.getByRole('button', { name: 'Remove' });
		await expectFocusOn(differentName);
		const tooltip = await body.findByRole('tooltip', {
			name: 'Removes the item permanently',
		});
		await waitFor(() => {
			expect(body.getAllByRole('tooltip')).toHaveLength(1);
			expect(differentName).toHaveAttribute('aria-describedby', tooltip.id);
		});
	});

	it('should render inside the landmark of its trigger', async () => {
		const { container } = render(<InsideLandmarkExample />);
		const body = getPortalScope(container);

		await userEvent.tab();
		await expectFocusOn(screen.getByRole('button', { name: 'Delete' }));

		const tooltip = await body.findByRole('tooltip');
		expect(
			screen.getByRole('region', { name: 'Item actions' })
		).toContainElement(tooltip);
	});

	it('should announce the temporary content when Enter is pressed on the trigger', async () => {
		const { container } = render(<ClickToCopyExample />);
		const body = getPortalScope(container);

		await userEvent.tab();
		await expectFocusOn(screen.getByRole('button', { name: 'Copy link' }));

		await userEvent.keyboard('{Enter}');

		await waitFor(() =>
			expect(body.getByRole('status')).toHaveTextContent('Copied!')
		);
	});

	it('should apply its own classes to the bubble when it is unstyled', async () => {
		const { container } = render(<UnstyledExample />);
		const body = getPortalScope(container);

		await userEvent.hover(screen.getByRole('button', { name: 'Hover me' }));

		const tooltip = await body.findByRole('tooltip');
		expect(tooltip).toHaveTextContent('Delete permanently');
		expect(tooltip).toHaveClass('bg-indigo-50');
	});
});
