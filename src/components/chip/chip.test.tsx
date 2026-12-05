import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { Chip } from '#components/chip/chip';

function findSlot(container: HTMLElement, slotName: string): Element | null {
	return container.querySelector(`[data-ms-slot="${slotName}"]`);
}

describe('Chip', () => {
	test('should be a released button without a checkmark when not pressed', () => {
		const { container } = render(<Chip pressed={false}>Action</Chip>);

		const chip = screen.getByRole('button', { name: 'Action' });
		expect(chip).toHaveAttribute('type', 'button');
		expect(chip).toHaveAttribute('aria-pressed', 'false');
		expect(findSlot(container, 'chip-check')).toBeNull();
	});

	test('should show a checkmark hidden from assistive technology when pressed', () => {
		const { container } = render(<Chip pressed>Action</Chip>);

		expect(screen.getByRole('button', { name: 'Action' })).toHaveAttribute(
			'aria-pressed',
			'true'
		);
		expect(findSlot(container, 'chip-check')).toHaveAttribute(
			'aria-hidden',
			'true'
		);
	});

	test('should call onClick when clicked', () => {
		const handleClick = vi.fn<() => void>();
		render(
			<Chip pressed={false} onClick={handleClick}>
				Action
			</Chip>
		);

		fireEvent.click(screen.getByRole('button'));

		expect(handleClick).toHaveBeenCalledTimes(1);
	});

	test('should not call onClick when disabled', () => {
		const handleClick = vi.fn<() => void>();
		render(
			<Chip pressed={false} disabled onClick={handleClick}>
				Action
			</Chip>
		);

		fireEvent.click(screen.getByRole('button'));

		expect(handleClick).not.toHaveBeenCalled();
	});

	test('should include the badge in the accessible name', () => {
		render(
			<Chip pressed={false} badge={0}>
				Done
			</Chip>
		);

		expect(screen.getByRole('button')).toHaveAccessibleName('Done 0');
	});

	test('should render a decorative icon', () => {
		const { container } = render(
			<Chip pressed={false} icon="ms-icon-info">
				Favourites
			</Chip>
		);

		expect(findSlot(container, 'chip-icon')).toHaveAttribute(
			'aria-hidden',
			'true'
		);
	});

	test('should keep only the layout classes when unstyled', () => {
		render(
			<Chip pressed unstyled className="from-caller">
				Action
			</Chip>
		);

		const chip = screen.getByRole('button');
		expect(chip).toHaveClass('ms-inline-flex', 'from-caller');
		expect(chip).not.toHaveClass('ms-border', 'ms-bg-selected-soft');
	});
});
