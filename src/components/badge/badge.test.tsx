import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { Badge } from '#components/badge/badge';

describe('Badge', () => {
	test('renders children', () => {
		render(<Badge>New</Badge>);
		expect(screen.getByText('New')).toBeInTheDocument();
	});

	test('applies default color, variant and size', () => {
		render(<Badge>New</Badge>);
		const badge = screen.getByText('New');
		expect(badge).toHaveClass(
			'ms-bg-primary-soft',
			'ms-text-sm',
			'ms-px-2.5',
			'ms-py-1'
		);
	});

	test('applies color class', () => {
		render(<Badge color="danger">Error</Badge>);
		expect(screen.getByText('Error')).toHaveClass('ms-bg-danger-soft');
	});

	test('applies solid variant', () => {
		render(
			<Badge color="danger" variant="solid">
				Error
			</Badge>
		);
		expect(screen.getByText('Error')).toHaveClass(
			'ms-bg-danger',
			'ms-text-on-danger'
		);
	});

	test('applies outline variant', () => {
		render(
			<Badge color="danger" variant="outline">
				Error
			</Badge>
		);
		expect(screen.getByText('Error')).toHaveClass('ms-border-danger-border');
	});

	test('applies size classes', () => {
		render(<Badge size="xs">Small</Badge>);
		expect(screen.getByText('Small')).toHaveClass('ms-text-xs', 'ms-px-1.5');
	});

	test('applies text-base (not text-md) for the md size', () => {
		render(<Badge size="md">Medium</Badge>);
		expect(screen.getByText('Medium')).toHaveClass('ms-text-base');
	});

	test('applies radius class', () => {
		render(<Badge radius="full">Pill</Badge>);
		expect(screen.getByText('Pill')).toHaveClass('ms-rounded-full');
	});

	test('forwards a custom className alongside its own classes', () => {
		render(<Badge className="custom">Pill</Badge>);
		const badge = screen.getByText('Pill');
		expect(badge).toHaveClass('custom');
		expect(badge).toHaveClass('ms-inline-flex');
	});

	test('forwards a ref to the underlying span', () => {
		const ref = { current: null as HTMLSpanElement | null };
		render(<Badge ref={ref}>Pill</Badge>);
		expect(ref.current).toBe(screen.getByText('Pill'));
	});

	test('keeps only layout classes when unstyled', () => {
		render(
			<Badge unstyled color="danger" variant="solid" size="lg" radius="full">
				Bare
			</Badge>
		);
		const badge = screen.getByText('Bare');
		expect(badge).toHaveClass('ms-inline-flex', 'ms-items-center');
		expect(badge).not.toHaveClass(
			'ms-gap-1',
			'ms-border',
			'ms-rounded-full',
			'ms-px-3.5',
			'ms-text-lg',
			'ms-bg-danger'
		);
	});
});
