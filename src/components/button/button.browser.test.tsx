import { render, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Button } from '#components/button/button';
import { resolveColorToken } from '#testing/play_helpers.ts';

describe('Button', () => {
	it('should keep the fill of a pressed neutral button while it is hovered', async () => {
		const { container } = render(
			<Button color="neutral" pressed>
				Pressed neutral
			</Button>
		);
		const button = within(container).getByRole('button', { pressed: true });
		const expectedFill = resolveColorToken('neutral-active', container);

		expect(getComputedStyle(button).backgroundColor).toBe(expectedFill);
		expect(getComputedStyle(button).color).toBe(
			resolveColorToken('on-neutral-active', container)
		);

		await userEvent.hover(button);

		expect(getComputedStyle(button).backgroundColor).toBe(expectedFill);
	});
});
