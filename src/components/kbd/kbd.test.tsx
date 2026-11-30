import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { Kbd } from '#components/kbd/kbd';

describe('Kbd', () => {
	test('renders children inside a kbd element', () => {
		render(<Kbd>Ctrl</Kbd>);
		const kbd = screen.getByText('Ctrl');
		expect(kbd.tagName).toBe('KBD');
	});

	test('merges custom className', () => {
		render(<Kbd className="ml-1">K</Kbd>);
		expect(screen.getByText('K')).toHaveClass('ml-1');
	});

	test('applies default size', () => {
		render(<Kbd>Ctrl</Kbd>);
		expect(screen.getByText('Ctrl')).toHaveClass('ms-text-xs', 'ms-px-2');
	});

	test('applies size classes', () => {
		render(<Kbd size="lg">Ctrl</Kbd>);
		expect(screen.getByText('Ctrl')).toHaveClass('ms-text-base', 'ms-px-3');
	});

	test('unstyled drops the default box styling', () => {
		render(<Kbd unstyled>Ctrl</Kbd>);
		expect(screen.getByText('Ctrl')).not.toHaveClass('ms-bg-neutral-soft');
	});

	test('applies radius class', () => {
		render(<Kbd radius="full">Ctrl</Kbd>);
		expect(screen.getByText('Ctrl')).toHaveClass('ms-rounded-full');
	});
});
