import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { Notice } from '#components/notice/notice';

function getSlot(container: HTMLElement, name: string): HTMLElement | null {
	return container.querySelector(`[data-ms-slot="${name}"]`);
}

describe('Notice', () => {
	test('should render a div by default', () => {
		const { container } = render(<Notice>Back online</Notice>);

		expect(getSlot(container, 'notice')?.tagName).toBe('DIV');
	});

	test('should keep the same output element, announced as a status, when its text appears', () => {
		const { rerender } = render(<Notice as="output">{null}</Notice>);
		const region = screen.getByRole('status');
		expect(region.tagName).toBe('OUTPUT');
		expect(region).toBeEmptyDOMElement();

		rerender(<Notice as="output">You are offline</Notice>);

		expect(screen.getByRole('status')).toBe(region);
		expect(region).toHaveTextContent('You are offline');
	});

	test('should render a section when as is section', () => {
		const { container } = render(<Notice as="section">Back online</Notice>);

		expect(getSlot(container, 'notice')?.tagName).toBe('SECTION');
	});

	test('should render a decorative icon and the text without a role by default', () => {
		const { container } = render(<Notice>Back online</Notice>);

		expect(screen.getByText('Back online')).toBeInTheDocument();
		expect(getSlot(container, 'notice')).not.toHaveAttribute('role');
		expect(getSlot(container, 'notice-icon')).toHaveAttribute(
			'aria-hidden',
			'true'
		);
		expect(screen.queryByRole('button')).not.toBeInTheDocument();
	});

	test('should render no icon when icon is false', () => {
		const { container } = render(<Notice icon={false}>Back online</Notice>);

		expect(getSlot(container, 'notice-icon')).not.toBeInTheDocument();
	});

	test('should replace the default icon when an icon class is given', () => {
		const { container } = render(<Notice icon="my-icon">Back online</Notice>);

		expect(getSlot(container, 'notice-icon')).toHaveClass('my-icon');
		expect(getSlot(container, 'notice-icon')).not.toHaveClass('ms-icon-info');
	});

	test('should render the actions after the text', () => {
		render(<Notice actions={<button>Review</button>}>2 changes</Notice>);

		expect(screen.getByRole('button', { name: 'Review' })).toBeInTheDocument();
	});

	test('should call onDismiss when the close button is clicked', () => {
		const onDismiss = vi.fn<() => void>();
		render(<Notice onDismiss={onDismiss}>Offline</Notice>);

		fireEvent.click(screen.getByRole('button', { name: 'Close' }));

		expect(onDismiss).toHaveBeenCalledOnce();
	});

	test('should keep the same live region when its text appears', () => {
		const { rerender } = render(<Notice role="status">{null}</Notice>);
		const region = screen.getByRole('status');
		expect(region).toBeEmptyDOMElement();
		expect(region).not.toHaveAttribute('class');

		rerender(<Notice role="status">You are offline</Notice>);

		expect(screen.getByRole('status')).toBe(region);
		expect(region).toHaveTextContent('You are offline');
	});

	test('should render neither icon nor buttons when it has no text', () => {
		render(
			<Notice
				role="status"
				actions={<button>Review</button>}
				onDismiss={() => undefined}
			>
				{false}
			</Notice>
		);

		expect(screen.getByRole('status')).toBeEmptyDOMElement();
	});

	test('should render nothing inside when every conditional message is absent', () => {
		render(
			<Notice role="status" onDismiss={() => undefined}>
				{[false, null, '']}
			</Notice>
		);

		expect(screen.getByRole('status')).toBeEmptyDOMElement();
	});

	test('should render the text 0', () => {
		render(<Notice>{0}</Notice>);

		expect(screen.getByText('0')).toBeInTheDocument();
	});

	test('should keep the layout and drop the look when unstyled', () => {
		const { container } = render(<Notice unstyled>Offline</Notice>);

		expect(getSlot(container, 'notice')).toHaveClass('ms-flex');
		expect(getSlot(container, 'notice')).not.toHaveClass('ms-notice');
		expect(getSlot(container, 'notice-icon')).not.toBeInTheDocument();
	});
});
