import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { Select } from '#components/select/select';

const OPTIONS = [
	{ value: 'a', label: 'Option A' },
	{ value: 'b', label: 'Option B' },
];

describe('Select', () => {
	test('renders label', () => {
		render(<Select label="Country" options={OPTIONS} />);
		expect(screen.getByLabelText('Country')).toBeInTheDocument();
	});

	test('renders all options', () => {
		render(<Select label="Country" options={OPTIONS} />);
		expect(
			screen.getByRole('option', { name: 'Option A' })
		).toBeInTheDocument();
		expect(
			screen.getByRole('option', { name: 'Option B' })
		).toBeInTheDocument();
	});

	test('renders a placeholder option when provided', () => {
		render(
			<Select label="Country" options={OPTIONS} placeholder="Choose one" />
		);
		expect(
			screen.getByRole('option', { name: 'Choose one' })
		).toBeInTheDocument();
	});

	test('renders as uncontrolled with defaultValue', () => {
		render(<Select label="Country" options={OPTIONS} defaultValue="b" />);
		expect(screen.getByLabelText('Country')).toHaveValue('b');
	});

	test('calls onChange when selection changes', () => {
		const handleChange = vi.fn<() => void>();
		render(
			<Select label="Country" options={OPTIONS} onChange={handleChange} />
		);

		fireEvent.change(screen.getByLabelText('Country'), {
			target: { value: 'b' },
		});

		expect(handleChange).toHaveBeenCalledTimes(1);
	});

	test('stays controlled by the value prop', () => {
		render(
			<Select
				label="Country"
				options={OPTIONS}
				value="a"
				onChange={vi.fn<() => void>()}
			/>
		);
		const select = screen.getByLabelText('Country');

		fireEvent.change(select, { target: { value: 'b' } });

		expect(select).toHaveValue('a');
	});

	test('shows an error message wired to aria-describedby', () => {
		render(<Select label="Country" options={OPTIONS} error="Required" />);
		const select = screen.getByLabelText('Country');
		const errorMessage = screen.getByText('Required');

		expect(errorMessage).toHaveTextContent('Required');
		expect(select).toHaveAttribute('aria-invalid', 'true');
		expect(select).toHaveAttribute('aria-describedby', errorMessage.id);
	});

	test('merges a caller-supplied aria-describedby with the error id', () => {
		render(
			<Select
				label="Country"
				options={OPTIONS}
				aria-describedby="hint"
				error="Required"
			/>
		);
		const select = screen.getByLabelText('Country');
		const errorMessage = screen.getByText('Required');
		const describedBy = select.getAttribute('aria-describedby');

		expect(describedBy).toContain('hint');
		expect(describedBy).toContain(errorMessage.id);
	});

	test('keeps only the caller-supplied aria-describedby when there is no error', () => {
		render(
			<Select label="Country" options={OPTIONS} aria-describedby="hint" />
		);
		expect(screen.getByLabelText('Country')).toHaveAttribute(
			'aria-describedby',
			'hint'
		);
	});

	test('forwards disabled to the select', () => {
		render(<Select label="Country" options={OPTIONS} disabled />);
		expect(screen.getByLabelText('Country')).toBeDisabled();
	});

	test('unstyled variant drops the default select styling', () => {
		render(<Select label="Country" options={OPTIONS} unstyled />);
		expect(screen.getByLabelText('Country')).not.toHaveClass(
			'ms-border-border-strong'
		);
	});

	test('draws the chevron in an element that is hidden from assistive technology and lets clicks through', () => {
		const { container } = render(<Select label="Country" options={OPTIONS} />);
		const chevron = container.querySelector('.ms-icon-select-chevron');

		expect(chevron).toHaveAttribute('aria-hidden', 'true');
		expect(chevron).toHaveClass('ms-pointer-events-none');
	});

	test('keeps the select and its chevron in one row, with the chevron after the select', () => {
		const { container } = render(<Select label="Country" options={OPTIONS} />);
		const select = screen.getByLabelText('Country');

		expect(select.nextElementSibling).toBe(
			container.querySelector('.ms-icon-select-chevron')
		);
	});

	test('dims the chevron with a disabled select', () => {
		const { container } = render(
			<Select label="Country" options={OPTIONS} disabled />
		);

		expect(screen.getByLabelText('Country')).toHaveClass('ms-peer');
		expect(container.querySelector('.ms-icon-select-chevron')).toHaveClass(
			'peer-disabled:ms-opacity-disabled'
		);
	});

	test('draws no chevron and adds no wrapper when unstyled', () => {
		const { container } = render(
			<Select label="Country" options={OPTIONS} unstyled />
		);
		const select = screen.getByLabelText('Country');

		expect(container.querySelector('.ms-icon-select-chevron')).toBeNull();
		expect(select.nextElementSibling).toBeNull();
		expect(select.parentElement).not.toHaveClass('ms-flex');
	});

	test('uses the caller id verbatim so external labels can target it', () => {
		render(<Select label="Country" options={OPTIONS} id="country" />);
		expect(screen.getByLabelText('Country')).toHaveAttribute('id', 'country');
	});

	test('marks a node label as required', () => {
		render(<Select label={<span>Country</span>} options={OPTIONS} required />);
		expect(screen.getByText('*')).toBeInTheDocument();
	});

	test('renders no required mark when there is no label', () => {
		render(<Select options={OPTIONS} required />);
		expect(screen.queryByText('*')).not.toBeInTheDocument();
	});

	test('should link the description through aria-describedby when description is set', () => {
		render(
			<Select label="Country" options={OPTIONS} description="Help text" />
		);
		expect(screen.getByLabelText('Country')).toHaveAccessibleDescription(
			'Help text'
		);
	});

	test('should merge caller aria-describedby with description and error', () => {
		render(
			<>
				<p id="hint">Hint</p>
				<Select
					label="Country"
					options={OPTIONS}
					aria-describedby="hint"
					description="Help text"
					error="Required"
				/>
			</>
		);
		expect(screen.getByLabelText('Country')).toHaveAccessibleDescription(
			'Hint Help text Required'
		);
	});

	test('should render a non-string description node', () => {
		render(
			<Select
				label="Country"
				options={OPTIONS}
				description={<em>Rich help</em>}
			/>
		);
		expect(screen.getByText('Rich help')).toBeInTheDocument();
	});

	test('should be described by the error when error is set', () => {
		render(<Select label="Country" options={OPTIONS} error="Required" />);
		expect(screen.getByLabelText('Country')).toHaveAccessibleDescription(
			'Required'
		);
	});

	test('should have no axe violations with label, description and error', async () => {
		const { container } = render(
			<Select
				label="Country"
				options={OPTIONS}
				description="Help text"
				error="Required"
			/>
		);
		expect(await axe(container)).toHaveNoViolations();
	});
});

const READONLY_OPTIONS = [{ value: 'a', label: 'Option A' }] as const;

test('should accept a readonly array of options', () => {
	render(<Select label="Pick" options={READONLY_OPTIONS} />);

	expect(screen.getAllByRole('option').length).toBeGreaterThan(0);
});
