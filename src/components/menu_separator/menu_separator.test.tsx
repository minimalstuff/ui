import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { MenuSeparator } from '#components/menu_separator/menu_separator';

describe('MenuSeparator', () => {
	test('renders a horizontal separator', () => {
		render(<MenuSeparator />);
		expect(screen.getByRole('separator')).toHaveAttribute(
			'aria-orientation',
			'horizontal'
		);
	});

	test('is not exposed as a menu item', () => {
		render(<MenuSeparator />);
		expect(screen.queryByRole('menuitem')).not.toBeInTheDocument();
	});

	test('applies its own border classes by default', () => {
		render(<MenuSeparator />);
		expect(screen.getByRole('separator')).toHaveClass('ms-border-t');
	});

	test('drops its border classes when unstyled', () => {
		render(<MenuSeparator unstyled />);
		expect(screen.getByRole('separator')).not.toHaveClass('ms-border-t');
	});

	test('forwards a custom className', () => {
		render(<MenuSeparator className="custom" />);
		expect(screen.getByRole('separator')).toHaveClass('custom');
	});
});
