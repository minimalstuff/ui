import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Checkbox } from '#components/checkbox/checkbox';
import { SelectAllExample } from '#components/checkbox/examples/select_all.example';

function expectInputAtCentreOf(input: HTMLElement, target: Element): void {
	const { left, top, width, height } = target.getBoundingClientRect();
	const hit = document.elementFromPoint(left + width / 2, top + height / 2);

	expect(hit).toBe(input);
}

describe('Checkbox', () => {
	it('should focus the checkbox and show the focus ring when Tab is pressed', async () => {
		render(<Checkbox aria-label="Accept terms and conditions" />);
		const checkbox = screen.getByRole('checkbox', {
			name: 'Accept terms and conditions',
		});

		await userEvent.tab();

		expect(checkbox).toHaveFocus();
		const ring = checkbox.parentElement;
		if (!ring) throw new Error('expected a focus-ring wrapper element');
		expect(getComputedStyle(ring).boxShadow).not.toBe('none');
	});

	it('should toggle the parent from the mixed state when it is clicked', async () => {
		render(<SelectAllExample />);
		const parent = screen.getByRole<HTMLInputElement>('checkbox', {
			name: 'Select all',
		});

		expect(parent.indeterminate).toBe(true);

		await userEvent.click(parent);
		expect(parent).toBeChecked();

		await userEvent.click(parent);
		expect(parent).not.toBeChecked();
	});

	it('should cover the box with the input when the checkbox has no label', async () => {
		render(<Checkbox aria-label="Select row" />);
		const checkbox = screen.getByRole('checkbox', { name: 'Select row' });
		const visualBox = checkbox.nextElementSibling;
		if (!visualBox)
			throw new Error('expected the visual box next to the input');

		expectInputAtCentreOf(checkbox, visualBox);
		await userEvent.click(checkbox);

		expect(checkbox).toBeChecked();
	});

	it('should cover the card with the input when the card checkbox has no label', async () => {
		render(
			<div data-testid="card-host">
				<Checkbox aria-label="Select row" variant="card" />
			</div>
		);
		const checkbox = screen.getByRole('checkbox', { name: 'Select row' });
		const card = checkbox.parentElement?.parentElement;
		if (!card) throw new Error('expected the card container');

		expectInputAtCentreOf(checkbox, card);
		await userEvent.click(checkbox);

		expect(checkbox).toBeChecked();
	});
});
