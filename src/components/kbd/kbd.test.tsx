import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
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
		expect(screen.getByText('Ctrl')).toHaveClass('ms-kbd-text-xs', 'ms-px-2');
	});

	test('applies size classes', () => {
		render(<Kbd size="lg">Ctrl</Kbd>);
		expect(screen.getByText('Ctrl')).toHaveClass('ms-kbd-text-base', 'ms-px-3');
	});

	test('unstyled drops the hooks and keeps the size', () => {
		render(<Kbd unstyled>Ctrl</Kbd>);
		const kbd = screen.getByText('Ctrl');
		expect(kbd).not.toHaveClass('ms-kbd', 'ms-kbd-radius', 'ms-kbd-text-xs');
		expect(kbd).toHaveClass('ms-px-2', 'ms-text-xs');
	});

	test('reads the radius hook when the radius prop is absent', () => {
		render(<Kbd>Ctrl</Kbd>);
		expect(screen.getByText('Ctrl')).toHaveClass('ms-kbd', 'ms-kbd-radius');
	});

	test('applies radius class', () => {
		render(<Kbd radius="full">Ctrl</Kbd>);
		const kbd = screen.getByText('Ctrl');
		expect(kbd).toHaveClass('ms-rounded-full');
		expect(kbd).not.toHaveClass('ms-kbd-radius');
	});

	test('forwards the native attributes and the ref', () => {
		const ref = createRef<HTMLElement>();
		render(
			<Kbd ref={ref} aria-hidden="true" id="shortcut" title="Shortcut">
				K
			</Kbd>
		);
		const kbd = screen.getByText('K');
		expect(kbd).toHaveAttribute('aria-hidden', 'true');
		expect(kbd).toHaveAttribute('id', 'shortcut');
		expect(kbd).toHaveAttribute('title', 'Shortcut');
		expect(ref.current).toBe(kbd);
	});
});
