import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { RadioOptions } from '#components/radio_options/radio_options';

const OPTIONS = [
	{ value: 'a', label: 'Option A' },
	{ value: 'b', label: 'Option B' },
];

describe('RadioOptions', () => {
	test('positions the hidden input inside its card so focusing it never scrolls an outer container', () => {
		render(<RadioOptions options={OPTIONS} />);
		const input = screen.getByRole('radio', { name: 'Option A' });
		expect(input).toHaveClass('ms-sr-only');
		expect(input.closest('label')).toHaveClass('ms-relative');
	});

	test('renders an option per entry', () => {
		render(<RadioOptions options={OPTIONS} />);
		expect(screen.getByRole('radio', { name: 'Option A' })).toBeInTheDocument();
		expect(screen.getByRole('radio', { name: 'Option B' })).toBeInTheDocument();
	});

	test('normalizes plain string options', () => {
		render(<RadioOptions options={['A', 'B']} />);
		expect(screen.getByRole('radio', { name: 'A' })).toBeInTheDocument();
	});

	test('selects defaultValue when uncontrolled', () => {
		render(<RadioOptions options={OPTIONS} defaultValue="b" />);
		expect(screen.getByRole('radio', { name: 'Option B' })).toBeChecked();
	});

	test('selecting an option updates state when uncontrolled', () => {
		render(<RadioOptions options={OPTIONS} />);

		fireEvent.click(screen.getByRole('radio', { name: 'Option B' }));

		expect(screen.getByRole('radio', { name: 'Option B' })).toBeChecked();
		expect(screen.getByRole('radio', { name: 'Option A' })).not.toBeChecked();
	});

	test('calls onChange with the selected value', () => {
		const handleChange = vi.fn<() => void>();
		render(<RadioOptions options={OPTIONS} onChange={handleChange} />);

		fireEvent.click(screen.getByRole('radio', { name: 'Option B' }));

		expect(handleChange).toHaveBeenCalledWith('b');
	});

	test('stays controlled by the value prop', () => {
		render(
			<RadioOptions
				options={OPTIONS}
				value="a"
				onChange={vi.fn<() => void>()}
			/>
		);

		fireEvent.click(screen.getByRole('radio', { name: 'Option B' }));

		expect(screen.getByRole('radio', { name: 'Option A' })).toBeChecked();
	});

	test('shows an error message wired to the fieldset', () => {
		render(<RadioOptions options={OPTIONS} error="Pick one" />);
		const errorMessage = screen.getByText('Pick one');
		expect(errorMessage).toHaveTextContent('Pick one');
	});

	test('marks the radio group invalid and not the individual radios when there is an error', () => {
		render(<RadioOptions options={OPTIONS} error="Pick one" />);

		expect(screen.getByRole('radiogroup')).toHaveAttribute(
			'aria-invalid',
			'true'
		);
		for (const radio of screen.getAllByRole('radio')) {
			expect(radio).not.toHaveAttribute('aria-invalid');
		}
	});

	test('does not mark the radio group invalid when there is no error', () => {
		render(<RadioOptions options={OPTIONS} />);

		expect(screen.getByRole('radiogroup')).not.toHaveAttribute('aria-invalid');
	});

	test('merges a caller-supplied aria-describedby with the error id', () => {
		const { container } = render(
			<RadioOptions
				options={OPTIONS}
				aria-describedby="hint"
				error="Pick one"
			/>
		);
		const fieldset = container.querySelector('fieldset');
		const errorMessage = screen.getByText('Pick one');
		const describedBy = fieldset?.getAttribute('aria-describedby');

		expect(describedBy).toContain('hint');
		expect(describedBy).toContain(errorMessage.id);
	});

	test('keeps only the caller-supplied aria-describedby when there is no error', () => {
		const { container } = render(
			<RadioOptions options={OPTIONS} aria-describedby="hint" />
		);
		expect(container.querySelector('fieldset')).toHaveAttribute(
			'aria-describedby',
			'hint'
		);
	});

	test('renders option description', () => {
		render(
			<RadioOptions
				options={[{ value: 'a', label: 'Option A', description: 'Details' }]}
			/>
		);
		expect(screen.getByText('Details')).toBeInTheDocument();
	});

	test('disables all options when disabled', () => {
		render(<RadioOptions options={OPTIONS} disabled />);
		expect(screen.getByRole('radio', { name: 'Option A' })).toBeDisabled();
		expect(screen.getByRole('radio', { name: 'Option B' })).toBeDisabled();
	});

	test('uses the caller id verbatim for the radio group', () => {
		render(<RadioOptions options={OPTIONS} id="plan" />);
		expect(screen.getByRole('radio', { name: 'Option A' })).toHaveAttribute(
			'id',
			'plan-0'
		);
	});

	test('keeps an option disabled when the group is explicitly enabled', () => {
		render(
			<RadioOptions
				disabled={false}
				options={[
					{ value: 'a', label: 'Option A' },
					{ value: 'b', label: 'Option B', disabled: true },
				]}
			/>
		);
		expect(screen.getByRole('radio', { name: 'Option B' })).toBeDisabled();
	});

	test('forwards className to each option row, not the legend', () => {
		render(<RadioOptions options={OPTIONS} label="Plan" className="custom" />);
		const optionLabel = screen
			.getByRole('radio', {
				name: 'Option A',
			})
			.closest('label');

		expect(optionLabel).toHaveClass('custom');
		expect(screen.getByText('Plan')).not.toHaveClass('custom');
	});

	test('should exclude the description from the accessible name and expose it as description when option has one', () => {
		render(
			<RadioOptions
				options={[{ value: 'a', label: 'Option A', description: 'Details' }]}
			/>
		);
		const radio = screen.getByRole('radio');

		expect(radio).toHaveAccessibleName('Option A');
		expect(radio).toHaveAccessibleDescription('Details');
	});
});

const READONLY_OPTIONS = ['a', 'b'] as const;

test('should accept a readonly array of options', () => {
	render(<RadioOptions options={READONLY_OPTIONS} />);

	expect(screen.getAllByRole('radio').length).toBeGreaterThan(0);
});

describe('RadioOptions option lang', () => {
	test('should set lang on the label and description of an option that has one', () => {
		render(
			<RadioOptions
				options={[
					{ value: 'fr', label: 'Français', description: 'Langue', lang: 'fr' },
				]}
			/>
		);

		expect(screen.getByText('Français')).toHaveAttribute('lang', 'fr');
		expect(screen.getByText('Langue')).toHaveAttribute('lang', 'fr');
		expect(screen.getByRole('radio')).not.toHaveAttribute('lang');
	});

	test('should not set a lang attribute when the option has none', () => {
		render(
			<RadioOptions
				options={[{ value: 'en', label: 'English', description: 'Language' }]}
			/>
		);

		expect(screen.getByText('English')).not.toHaveAttribute('lang');
		expect(screen.getByText('Language')).not.toHaveAttribute('lang');
	});

	test('should wrap the options row when horizontal', () => {
		render(<RadioOptions options={OPTIONS} orientation="horizontal" />);

		const row = screen
			.getByRole('radio', { name: 'Option A' })
			.closest('label')?.parentElement;
		expect(row).toHaveClass('ms-flex-row', 'ms-flex-wrap');
	});

	test('should not wrap the options row when vertical', () => {
		render(<RadioOptions options={OPTIONS} />);

		const row = screen
			.getByRole('radio', { name: 'Option A' })
			.closest('label')?.parentElement;
		expect(row).not.toHaveClass('ms-flex-wrap');
	});

	test('should name the radio with the accessible label when set', () => {
		render(
			<RadioOptions
				options={[{ value: '1', label: 'Lu', accessibleLabel: 'Lundi' }]}
			/>
		);

		expect(screen.getByRole('radio', { name: 'Lundi' })).toBeInTheDocument();
	});

	test('should hide the visible label from assistive technology when an accessible label is set', () => {
		render(
			<RadioOptions
				options={[{ value: '1', label: 'Lu', accessibleLabel: 'Lundi' }]}
			/>
		);

		expect(screen.getByText('Lu')).toHaveAttribute('aria-hidden', 'true');
	});

	test('should name the radio with the label when no accessible label is set', () => {
		render(<RadioOptions options={[{ value: '1', label: 'Lu' }]} />);

		expect(screen.getByRole('radio', { name: 'Lu' })).toBeInTheDocument();
		expect(screen.getByText('Lu')).not.toHaveAttribute('aria-hidden');
	});

	test('should set the id on the fieldset and keep option ids when an id is given', () => {
		const { container } = render(<RadioOptions options={OPTIONS} id="days" />);

		expect(container.querySelector('fieldset')).toHaveAttribute('id', 'days');
		expect(screen.getByRole('radio', { name: 'Option A' })).toHaveAttribute(
			'id',
			'days-0'
		);
	});
});
