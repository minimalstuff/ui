import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { SegmentedControl } from '#components/segmented_control/segmented_control';

const VIEW_OPTIONS = [
	{ value: 'cover', label: 'Cover' },
	{ value: 'list', label: 'List' },
	{ value: 'ticket', label: 'Ticket', disabled: true },
];

function noop() {}

describe('SegmentedControl', () => {
	test('should group radios sharing one name under the legend, the value checked', () => {
		render(
			<SegmentedControl
				legend="View"
				options={VIEW_OPTIONS}
				value="list"
				onChange={noop}
			/>
		);

		expect(screen.getByRole('radiogroup', { name: 'View' })).toBeVisible();
		const radios = screen.getAllByRole<HTMLInputElement>('radio');
		expect(new Set(radios.map((radio) => radio.name)).size).toBe(1);
		expect(screen.getByRole('radio', { name: 'List' })).toBeChecked();
	});

	test('should call onChange with the value of the chosen option', () => {
		const handleChange = vi.fn<(value: string) => void>();
		render(
			<SegmentedControl
				legend="View"
				options={VIEW_OPTIONS}
				value="list"
				onChange={handleChange}
			/>
		);

		fireEvent.click(screen.getByRole('radio', { name: 'Cover' }));

		expect(handleChange).toHaveBeenCalledExactlyOnceWith('cover');
	});

	test('should disable only the option marked as disabled', () => {
		render(
			<SegmentedControl
				legend="View"
				options={VIEW_OPTIONS}
				value="list"
				onChange={noop}
			/>
		);

		expect(screen.getByRole('radio', { name: 'Ticket' })).toBeDisabled();
		expect(screen.getByRole('radio', { name: 'Cover' })).toBeEnabled();
	});

	test('should keep a hidden legend as the group name', () => {
		render(
			<SegmentedControl
				legend="View"
				hideLegend
				options={VIEW_OPTIONS}
				value="list"
				onChange={noop}
			/>
		);

		expect(screen.getByRole('radiogroup', { name: 'View' })).toBeVisible();
		expect(screen.getByText('View')).toHaveClass('ms-sr-only');
	});

	test('should name an option by its accessibleLabel without warning', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(noop);
		render(
			<SegmentedControl
				legend="View"
				options={[
					{ value: 'list', label: 'List', accessibleLabel: 'List view' },
				]}
				value="list"
				onChange={noop}
			/>
		);

		expect(screen.getByRole('radio', { name: 'List view' })).toBeChecked();
		expect(warn).not.toHaveBeenCalled();
		warn.mockRestore();
	});

	test('should warn when accessibleLabel does not start with the visible label', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(noop);
		render(
			<SegmentedControl
				legend="View"
				options={[{ value: 'list', label: 'List', accessibleLabel: 'Rows' }]}
				value="list"
				onChange={noop}
			/>
		);

		expect(warn).toHaveBeenCalledWith(expect.stringContaining('"Rows"'));
		warn.mockRestore();
	});

	test('should hide on narrow screens only the labels of options with an icon', () => {
		render(
			<SegmentedControl
				legend="View"
				labelVisibility="wide"
				options={[
					{ value: 'cover', label: 'Cover', icon: 'ms-icon-info' },
					{ value: 'list', label: 'List' },
				]}
				value="list"
				onChange={noop}
			/>
		);

		expect(screen.getByText('Cover')).toHaveClass(
			'ms-segmented-control-wide-label'
		);
		expect(screen.getByText('List')).not.toHaveClass(
			'ms-segmented-control-wide-label'
		);
	});

	test('should drop the indicator and the surfaces when unstyled', () => {
		const { container } = render(
			<SegmentedControl
				legend="View"
				unstyled
				options={VIEW_OPTIONS}
				value="list"
				onChange={noop}
			/>
		);

		expect(
			container.querySelector('[data-ms-slot="segmented-control-indicator"]')
		).toBeNull();
		expect(
			container.querySelector('[data-ms-slot="segmented-control-track"]')
		).not.toHaveClass('ms-bg-neutral-soft');
		expect(
			container.querySelector('[data-ms-slot="segmented-control-option"]')
		).toHaveClass('has-[:focus-visible]:ms-outline-focus');
	});
});
