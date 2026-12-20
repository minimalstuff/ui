import { render, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { FilterGroupExample } from '#components/chip/examples/filter_group.example';

const MIN_TARGET_HEIGHT_PX = 24;

describe('Chip', () => {
	it('should press a chip and keep its height at the minimum target size when it is clicked', async () => {
		const { container } = render(<FilterGroupExample />);
		const comedy = within(container).getByRole('button', { name: 'Comedy 17' });

		await userEvent.click(comedy);

		expect(comedy).toHaveAttribute('aria-pressed', 'true');
		expect(comedy.getBoundingClientRect().height).toBeGreaterThanOrEqual(
			MIN_TARGET_HEIGHT_PX
		);
	});
});
