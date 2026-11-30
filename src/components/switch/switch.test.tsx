import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen } from '@testing-library/react';
import { type ChangeEvent, createRef } from 'react';
import { describe, expect, test, vi } from 'vitest';

import { Switch } from '#components/switch/switch';

describe('Switch', () => {
	test('renders label', () => {
		render(<Switch label="Enable notifications" />);
		expect(screen.getByText('Enable notifications')).toBeInTheDocument();
	});

	test('is off by default', () => {
		render(<Switch label="Enable notifications" />);
		expect(screen.getByRole('switch')).not.toBeChecked();
	});

	test('toggles when uncontrolled', () => {
		render(<Switch label="Enable notifications" />);
		const toggle = screen.getByRole('switch');

		fireEvent.click(toggle);

		expect(toggle).toBeChecked();
	});

	test('calls onChange with the new checked value', () => {
		const handleChange =
			vi.fn<(event: ChangeEvent<HTMLInputElement>) => void>();
		render(<Switch label="Enable notifications" onChange={handleChange} />);

		fireEvent.click(screen.getByRole('switch'));

		expect(handleChange).toHaveBeenCalledTimes(1);
		expect(handleChange.mock.calls[0][0].target.checked).toBe(true);
	});

	test('stays controlled by the checked prop', () => {
		render(
			<Switch
				label="Enable notifications"
				checked={false}
				onChange={vi.fn<() => void>()}
			/>
		);
		const toggle = screen.getByRole('switch');

		fireEvent.click(toggle);

		expect(toggle).not.toBeChecked();
	});

	test('shows an error message wired to aria-describedby', () => {
		render(<Switch label="Enable notifications" error="Required field" />);
		const toggle = screen.getByRole('switch');
		const errorMessage = screen.getByText('Required field');

		expect(errorMessage).toHaveTextContent('Required field');
		expect(toggle).toHaveAttribute('aria-invalid', 'true');
		expect(toggle).toHaveAttribute('aria-describedby', errorMessage.id);
	});

	test('shows a description wired to aria-describedby', () => {
		render(
			<Switch label="Enable notifications" description="Read the fine print" />
		);
		const toggle = screen.getByRole('switch');
		const description = screen.getByText('Read the fine print');

		expect(toggle).toHaveAttribute('aria-describedby', description.id);
	});

	test('merges a caller-supplied aria-describedby with the error id', () => {
		render(
			<Switch
				label="Enable notifications"
				aria-describedby="hint"
				error="Required field"
			/>
		);
		const toggle = screen.getByRole('switch');
		const errorMessage = screen.getByText('Required field');
		const describedBy = toggle.getAttribute('aria-describedby');

		expect(describedBy).toContain('hint');
		expect(describedBy).toContain(errorMessage.id);
	});

	test('keeps only the caller-supplied aria-describedby when nothing else applies', () => {
		render(<Switch label="Enable notifications" aria-describedby="hint" />);
		expect(screen.getByRole('switch')).toHaveAttribute(
			'aria-describedby',
			'hint'
		);
	});

	test('forwards disabled to the input', () => {
		render(<Switch label="Enable notifications" disabled />);
		expect(screen.getByRole('switch')).toBeDisabled();
	});

	test('unstyled drops the default track styling', () => {
		render(<Switch label="Enable notifications" unstyled />);
		const track = screen.getByRole('switch').parentElement;
		expect(track).not.toHaveClass('ms-rounded-full');
	});

	test('shrinks to content width by default', () => {
		const { container } = render(<Switch label="Enable notifications" />);
		expect(container.firstChild).toHaveClass('ms-w-fit');
	});

	test('spans the full width when fullWidth is set', () => {
		const { container } = render(
			<Switch label="Enable notifications" fullWidth />
		);
		expect(container.firstChild).toHaveClass('ms-w-full');
	});

	test('uses the caller id verbatim so external labels can target it', () => {
		render(<Switch label="Enable notifications" id="notifications" />);
		expect(screen.getByRole('switch')).toHaveAttribute('id', 'notifications');
	});

	test('renders no required mark when there is no label', () => {
		render(<Switch required />);
		expect(screen.queryByText('*')).not.toBeInTheDocument();
	});

	test('should warn when neither label nor aria-label is given', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		render(<Switch />);

		expect(warn).toHaveBeenCalledWith(
			'Switch: needs an accessible name. Provide a `label`, `aria-label` or `aria-labelledby` prop, or a `<label>` that targets it.'
		);
		warn.mockRestore();
	});

	test('should not warn when labelled', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		render(<Switch label="Enable notifications" />);

		expect(warn).not.toHaveBeenCalled();
		warn.mockRestore();
	});

	test('should not warn when named by an external label that targets its id', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		render(
			<>
				<label htmlFor="external">Accept terms</label>
				<Switch id="external" />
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
				<Switch />
			</label>
		);

		expect(warn).not.toHaveBeenCalled();
		warn.mockRestore();
	});

	test('should forward the consumer ref to the input', () => {
		const ref = createRef<HTMLInputElement>();

		render(<Switch ref={ref} aria-label="Enable" />);

		expect(ref.current).toBe(screen.getByRole('switch'));
	});

	describe('without a label', () => {
		test('should be named by aria-label only when no label is given', () => {
			const { container } = render(<Switch aria-label="Select row" />);
			const input = screen.getByRole('switch');

			expect(input).toHaveAccessibleName('Select row');
			expect((input as HTMLInputElement).labels).toHaveLength(0);
			expect(container.querySelector('label')).toBeNull();
		});

		test('should be named by an external label when one targets its id', () => {
			render(
				<>
					<label htmlFor="external">Accept terms</label>
					<Switch id="external" />
				</>
			);
			const input = screen.getByRole('switch');

			expect(input).toHaveAccessibleName('Accept terms');
			expect((input as HTMLInputElement).labels).toHaveLength(1);
		});
	});
});
