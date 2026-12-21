import { render, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { TooltipExample } from '#components/icon_button/examples/tooltip.example';
import { IconButton } from '#components/icon_button/icon_button';
import { iconButtonDocs } from '#components/icon_button/icon_button.docs';
import {
	expectFocusOn,
	getPortalScope,
	waitForOverlayOpen,
} from '#testing/play_helpers.ts';
import { StatesGallery } from '#testing/states/states_gallery.tsx';

const FOCUS_OUTLINE_WIDTH = '2px';

describe('IconButton', () => {
	it('should focus the button with a solid, 2px focus-visible outline when Tab is pressed', async () => {
		const { container } = render(
			<IconButton icon="i-mdi-close" aria-label="Close" />
		);
		const button = within(container).getByRole('button', { name: 'Close' });

		await userEvent.tab();

		await expectFocusOn(button);
		const style = getComputedStyle(button);
		expect(style.outlineStyle).toBe('solid');
		expect(style.outlineWidth).toBe(FOCUS_OUTLINE_WIDTH);
	});

	it('should open the tooltip on focus and close it on Escape', async () => {
		const { container } = render(<TooltipExample />);
		const body = getPortalScope(container);

		await userEvent.tab();
		const close = within(container).getByRole('button', { name: 'Close' });
		await expectFocusOn(close);
		const tooltip = await body.findByRole('tooltip');
		await waitForOverlayOpen(tooltip);
		expect(tooltip).toHaveTextContent('Close');
		expect(close).not.toHaveAttribute('aria-describedby');

		await userEvent.keyboard('{Escape}');

		await waitFor(() => {
			expect(body.queryByRole('tooltip')).not.toBeInTheDocument();
		});
	});

	it('should open the tooltip of the tooltip state on hover', async () => {
		const { container } = render(
			<StatesGallery
				manifest={iconButtonDocs.states}
				render={iconButtonDocs.render}
			/>
		);
		const tooltipState = container.querySelector<HTMLElement>(
			'[data-ms-state="with tooltip"]'
		);
		if (!tooltipState) throw new Error('The tooltip state is not rendered');

		await userEvent.hover(within(tooltipState).getByRole('button'));

		const tooltip = await getPortalScope(container).findByRole('tooltip');
		await waitFor(() => expect(tooltip).toBeVisible());
	});
});
