import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Switch } from '#components/switch/switch';
import { resolveColorToken } from '#testing/play_helpers.ts';

describe('Switch', () => {
	it('should swap the invalid focus ring for the focus ring when the invalid switch is focused', async () => {
		const { container } = render(
			<Switch label="Enable feature" error="This option is required" />
		);
		const track = screen.getByRole('switch').parentElement;
		if (!track) throw new Error('The switch has no track.');

		expect(getComputedStyle(track).boxShadow).toContain(
			resolveColorToken('focus-invalid', container)
		);

		await userEvent.tab();

		const focusedShadow = getComputedStyle(track).boxShadow;
		expect(focusedShadow).toContain(resolveColorToken('focus', container));
		expect(focusedShadow).not.toContain(
			resolveColorToken('focus-invalid', container)
		);
	});

	it('should cover the track with the input when the switch has no label', async () => {
		render(<Switch aria-label="Enable notifications" />);
		const toggle = screen.getByRole('switch', {
			name: 'Enable notifications',
		});
		const track = toggle.parentElement;
		if (!track) throw new Error('expected the track element');

		const { left, top, width, height } = track.getBoundingClientRect();
		const hit = document.elementFromPoint(left + width / 2, top + height / 2);
		expect(hit).toBe(toggle);
		await userEvent.click(toggle);

		expect(toggle).toBeChecked();
	});
});
