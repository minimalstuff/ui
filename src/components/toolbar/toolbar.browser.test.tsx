import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { HorizontalExample } from '#components/toolbar/examples/horizontal.example';
import { VerticalExample } from '#components/toolbar/examples/vertical.example';
import { WithDisabledItemsExample } from '#components/toolbar/examples/with_disabled_items.example';

function getItem(name: string): HTMLElement {
	return screen.getByRole('button', { name });
}

describe('Toolbar', () => {
	it('should rove focus with the arrow keys and wrap around', async () => {
		render(<HorizontalExample />);

		await userEvent.tab();
		expect(getItem('Bold')).toHaveFocus();
		await userEvent.keyboard('{ArrowRight}');
		expect(getItem('Italic')).toHaveFocus();
		await userEvent.keyboard('{End}');
		expect(getItem('Underline')).toHaveFocus();
		await userEvent.keyboard('{ArrowRight}');

		expect(getItem('Bold')).toHaveFocus();
		expect(screen.getByRole('toolbar')).toHaveAttribute(
			'aria-orientation',
			'horizontal'
		);
	});

	it('should move focus with the up and down arrows when vertical', async () => {
		render(<VerticalExample />);

		await userEvent.tab();
		await userEvent.keyboard('{ArrowDown}');

		expect(getItem('Italic')).toHaveFocus();
	});

	it('should skip a disabled item when moving with the arrow keys', async () => {
		render(<WithDisabledItemsExample />);

		await userEvent.tab();
		await userEvent.keyboard('{ArrowRight}');

		expect(getItem('Underline')).toHaveFocus();
	});
});
