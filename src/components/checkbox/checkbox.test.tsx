import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen } from '@testing-library/react';
import { type ChangeEvent, createRef } from 'react';
import { describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { Checkbox } from '#components/checkbox/checkbox';

describe('Checkbox', () => {
	test('renders label', () => {
		render(<Checkbox label="Accept terms" />);
		expect(screen.getByText('Accept terms')).toBeInTheDocument();
	});

	test('is unchecked by default', () => {
		render(<Checkbox label="Accept terms" />);
		expect(screen.getByRole('checkbox')).not.toBeChecked();
	});

	test('toggles when uncontrolled', () => {
		render(<Checkbox label="Accept terms" />);
		const checkbox = screen.getByRole('checkbox');

		fireEvent.click(checkbox);

		expect(checkbox).toBeChecked();
	});

	test('calls onChange with the new checked value', () => {
		const handleChange =
			vi.fn<(event: ChangeEvent<HTMLInputElement>) => void>();
		render(<Checkbox label="Accept terms" onChange={handleChange} />);

		fireEvent.click(screen.getByRole('checkbox'));

		expect(handleChange).toHaveBeenCalledTimes(1);
		expect(handleChange.mock.calls[0][0].target.checked).toBe(true);
	});

	test('stays controlled by the checked prop', () => {
		render(
			<Checkbox
				label="Accept terms"
				checked={false}
				onChange={vi.fn<() => void>()}
			/>
		);
		const checkbox = screen.getByRole('checkbox');

		fireEvent.click(checkbox);

		expect(checkbox).not.toBeChecked();
	});

	test('shows an error message wired to aria-describedby', () => {
		render(<Checkbox label="Accept terms" error="Required field" />);
		const checkbox = screen.getByRole('checkbox');
		const errorMessage = screen.getByText('Required field');

		expect(errorMessage).toHaveTextContent('Required field');
		expect(checkbox).toHaveAttribute('aria-invalid', 'true');
		expect(checkbox).toHaveAttribute('aria-describedby', errorMessage.id);
	});

	test('shows a description wired to aria-describedby', () => {
		render(<Checkbox label="Accept terms" description="Read the fine print" />);
		const checkbox = screen.getByRole('checkbox');
		const description = screen.getByText('Read the fine print');

		expect(checkbox).toHaveAttribute('aria-describedby', description.id);
	});

	test('merges a caller-supplied aria-describedby with the error id', () => {
		render(
			<Checkbox
				label="Accept terms"
				aria-describedby="hint"
				error="Required field"
			/>
		);
		const checkbox = screen.getByRole('checkbox');
		const errorMessage = screen.getByText('Required field');
		const describedBy = checkbox.getAttribute('aria-describedby');

		expect(describedBy).toContain('hint');
		expect(describedBy).toContain(errorMessage.id);
	});

	test('keeps only the caller-supplied aria-describedby when nothing else applies', () => {
		render(<Checkbox label="Accept terms" aria-describedby="hint" />);
		expect(screen.getByRole('checkbox')).toHaveAttribute(
			'aria-describedby',
			'hint'
		);
	});

	test('forwards disabled to the input', () => {
		render(<Checkbox label="Accept terms" disabled />);
		expect(screen.getByRole('checkbox')).toBeDisabled();
	});

	test('unstyled variant drops the default box styling', () => {
		render(<Checkbox label="Accept terms" unstyled />);
		const box = screen.getByRole('checkbox').nextElementSibling;
		expect(box).not.toHaveClass('ms-border-thick');
	});

	test('shrinks to content width by default', () => {
		const { container } = render(<Checkbox label="Accept terms" />);
		expect(container.firstChild).toHaveClass('ms-w-fit');
	});

	test('spans the full width when fullWidth is set', () => {
		const { container } = render(<Checkbox label="Accept terms" fullWidth />);
		expect(container.firstChild).toHaveClass('ms-w-full');
	});

	test('uses the caller id verbatim so external labels can target it', () => {
		render(<Checkbox label="Accept terms" id="terms" />);
		expect(screen.getByRole('checkbox')).toHaveAttribute('id', 'terms');
	});

	test('marks a node label as required', () => {
		render(<Checkbox label={<span>Accept terms</span>} required />);
		expect(screen.getByText('*')).toBeInTheDocument();
	});

	test('applies the radius to the focus ring wrapper and the box alike', () => {
		render(<Checkbox label="Accept terms" radius="full" />);
		const box = screen.getByRole('checkbox').nextElementSibling;
		expect(box?.parentElement).toHaveClass('ms-rounded-full');
	});

	test('renders no required mark when there is no label', () => {
		render(<Checkbox required />);
		expect(screen.queryByText('*')).not.toBeInTheDocument();
	});

	test('defaults to the inline variant when variant is omitted', () => {
		render(<Checkbox label="Accept terms" />);
		const label = screen.getByRole('checkbox').closest('label');
		expect(label).not.toHaveClass('ms-border');
	});

	test('card variant applies card chrome to the label', () => {
		render(<Checkbox label="Accept terms" variant="card" />);
		const label = screen.getByRole('checkbox').closest('label');
		expect(label).toHaveClass('ms-border');
	});

	test('card variant applies the selected styling when checked', () => {
		render(<Checkbox label="Accept terms" variant="card" defaultChecked />);
		const label = screen.getByRole('checkbox').closest('label');
		expect(label).toHaveClass('ms-border-selected');
	});

	test('card variant applies the error styling when there is an error', () => {
		render(
			<Checkbox label="Accept terms" variant="card" error="Required field" />
		);
		const label = screen.getByRole('checkbox').closest('label');
		expect(label).toHaveClass('ms-border-danger-border');
	});

	test('description stays associated with the input in the card variant', () => {
		render(
			<Checkbox
				label="Accept terms"
				description="Read the fine print"
				variant="card"
			/>
		);
		const checkbox = screen.getByRole('checkbox');
		const description = screen.getByText('Read the fine print');

		expect(checkbox).toHaveAttribute('aria-describedby', description.id);
	});

	test('card variant with unstyled drops the card padding', () => {
		render(<Checkbox label="Accept terms" variant="card" unstyled />);
		const label = screen.getByRole('checkbox').closest('label');
		expect(label).not.toHaveClass('ms-px-3');
	});

	test('renders the error message in the card variant', () => {
		render(
			<Checkbox label="Accept terms" variant="card" error="Required field" />
		);
		expect(screen.getByText('Required field')).toHaveTextContent(
			'Required field'
		);
	});

	test('should set the input indeterminate property when indeterminate is true', () => {
		render(<Checkbox label="Select all" indeterminate />);
		expect(screen.getByRole<HTMLInputElement>('checkbox').indeterminate).toBe(
			true
		);
	});

	test('should expose the mixed state when indeterminate is true', () => {
		render(<Checkbox label="Select all" indeterminate />);
		expect(screen.getByRole('checkbox')).toBePartiallyChecked();
	});

	test('should clear the indeterminate property when indeterminate turns false', () => {
		const { rerender } = render(<Checkbox label="Select all" indeterminate />);

		rerender(<Checkbox label="Select all" indeterminate={false} />);

		expect(screen.getByRole<HTMLInputElement>('checkbox').indeterminate).toBe(
			false
		);
	});

	test('should keep the indeterminate property after a click when the prop stays true', () => {
		render(
			<Checkbox
				label="Select all"
				indeterminate
				checked={false}
				onChange={vi.fn<() => void>()}
			/>
		);
		const checkbox = screen.getByRole<HTMLInputElement>('checkbox');

		fireEvent.click(checkbox);

		expect(checkbox.indeterminate).toBe(true);
	});

	test('should render the dash when indeterminate is true', () => {
		const { container } = render(<Checkbox label="Select all" indeterminate />);
		expect(
			container.querySelector('.ms-icon-checkbox-indeterminate')
		).toBeInTheDocument();
	});

	test('should render the dash instead of the checkmark when indeterminate and checked', () => {
		const { container } = render(
			<Checkbox label="Select all" indeterminate defaultChecked />
		);
		expect(
			container.querySelector('.ms-icon-checkbox-check')
		).not.toBeInTheDocument();
	});

	test('should render the dash when indeterminate in the card variant', () => {
		const { container } = render(
			<Checkbox label="Select all" indeterminate variant="card" />
		);
		expect(
			container.querySelector('.ms-icon-checkbox-indeterminate')
		).toBeInTheDocument();
	});

	test('should keep the caller ref working when indeterminate is true', () => {
		const ref = createRef<HTMLInputElement>();
		render(<Checkbox label="Select all" indeterminate ref={ref} />);
		expect(ref.current).toBe(screen.getByRole('checkbox'));
	});

	test('should have no axe violations when indeterminate', async () => {
		const { container } = render(<Checkbox label="Select all" indeterminate />);
		expect(await axe(container)).toHaveNoViolations();
	});

	test('should exclude the description from the accessible name and expose it as description when card variant', () => {
		render(
			<Checkbox
				variant="card"
				label="Accept terms"
				description="Read the fine print"
			/>
		);
		const checkbox = screen.getByRole('checkbox');

		expect(checkbox).toHaveAccessibleName('Accept terms');
		expect(checkbox).toHaveAccessibleDescription('Read the fine print');
	});

	test('should warn when neither label nor aria-label is given', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		render(<Checkbox />);

		expect(warn).toHaveBeenCalledWith(
			'Checkbox: needs an accessible name. Provide a `label`, `aria-label` or `aria-labelledby` prop, or a `<label>` that targets it.'
		);
		warn.mockRestore();
	});

	test('should not warn when an aria-label is given', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		render(<Checkbox aria-label="Accept terms" />);

		expect(warn).not.toHaveBeenCalled();
		warn.mockRestore();
	});

	test('should not warn when named by an external label that targets its id', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		render(
			<>
				<label htmlFor="external">Accept terms</label>
				<Checkbox id="external" />
			</>
		);

		expect(warn).not.toHaveBeenCalled();
		warn.mockRestore();
	});

	test('should not warn when wrapped in a consumer label', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		render(
			// oxlint-disable-next-line jsx-a11y/label-has-associated-control -- the control is a custom component the rule cannot see
			<label>
				Accept terms
				<Checkbox />
			</label>
		);

		expect(warn).not.toHaveBeenCalled();
		warn.mockRestore();
	});

	describe('without a label', () => {
		test('should be named by aria-label only when no label is given', () => {
			const { container } = render(<Checkbox aria-label="Select row" />);
			const input = screen.getByRole('checkbox');

			expect(input).toHaveAccessibleName('Select row');
			expect((input as HTMLInputElement).labels).toHaveLength(0);
			expect(container.querySelector('label')).toBeNull();
		});

		test('should be named by an external label when one targets its id', () => {
			render(
				<>
					<label htmlFor="external">Accept terms</label>
					<Checkbox id="external" />
				</>
			);
			const input = screen.getByRole('checkbox');

			expect(input).toHaveAccessibleName('Accept terms');
			expect((input as HTMLInputElement).labels).toHaveLength(1);
		});

		test('should render no label element in the card variant', () => {
			const { container } = render(
				<Checkbox variant="card" aria-label="Select row" />
			);

			expect(container.querySelector('label')).toBeNull();
			expect(screen.getByRole('checkbox')).toHaveAccessibleName('Select row');
		});
	});
});
