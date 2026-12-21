import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { CharacterCountExample } from '#components/input/examples/character_count.example';
import { ExternalDescriptionExample } from '#components/input/examples/external_description.example';
import { WithStartIconAndEndExample } from '#components/input/examples/with_start_icon_and_end.example';

describe('Input', () => {
	it('should update the description when a character is typed', async () => {
		render(<CharacterCountExample />);
		const input = screen.getByLabelText('Username');
		expect(input).toHaveAccessibleDescription('2/3 min · 2/20 max');

		await userEvent.type(input, 'c');

		expect(input).toHaveAccessibleDescription('3/3 min · 3/20 max');
	});

	it('should keep an external description linked next to the error', () => {
		render(<ExternalDescriptionExample />);
		const input = screen.getByLabelText('Email');
		const errorMessage = screen.getByText('Invalid email');

		const describedBy = input.getAttribute('aria-describedby')?.split(' ');

		expect(describedBy).toContain('email-hint');
		expect(describedBy).toContain(errorMessage.id);
	});

	it('should keep its label as name and keep the end content inside the field when it has a start icon and an end', async () => {
		render(<WithStartIconAndEndExample />);
		const field = screen.getByRole('textbox', { name: 'Search' });

		await userEvent.type(field, 'tunnels');
		const end = document.querySelector('[data-ms-slot="input-end"]');
		const endBox = end?.getBoundingClientRect();
		const fieldBox = field.getBoundingClientRect();

		expect(field).toHaveValue('tunnels');
		expect(endBox?.left).toBeGreaterThan(fieldBox.left);
		expect(endBox?.right).toBeLessThanOrEqual(fieldBox.right);
	});
});
