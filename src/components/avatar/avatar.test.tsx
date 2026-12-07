import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { Avatar } from '#components/avatar/avatar';

describe('Avatar', () => {
	test('renders the first letter of the name', () => {
		render(<Avatar name="Sonny" />);
		expect(screen.getByRole('img')).toHaveTextContent('S');
	});

	test('uppercases the initial', () => {
		render(<Avatar name="sonny" />);
		expect(screen.getByRole('img')).toHaveTextContent('S');
	});

	test('ignores leading whitespace when deriving the initial', () => {
		render(<Avatar name="   sonny" />);
		expect(screen.getByRole('img')).toHaveTextContent('S');
	});

	test('keeps an astral-plane character whole', () => {
		render(<Avatar name="𝒮onny" />);
		expect(screen.getByRole('img')).toHaveTextContent('𝒮');
	});

	test('keeps a multi-code-point grapheme whole', () => {
		render(<Avatar name="👋🏽 Sonny" />);
		expect(screen.getByRole('img')).toHaveTextContent('👋🏽');
	});

	test('renders no initial for a blank name', () => {
		const { container } = render(<Avatar name="   " />);
		expect(container.firstChild).toHaveTextContent('');
	});

	test('hides itself from assistive tech when there is no name to announce', () => {
		const { container } = render(<Avatar name="   " />);

		expect(screen.queryByRole('img')).not.toBeInTheDocument();
		expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
	});

	test('announces the full name instead of the initial', () => {
		render(<Avatar name="Sonny Dev" />);
		expect(screen.getByRole('img', { name: 'Sonny Dev' })).toBeInTheDocument();
	});

	test('hides itself from assistive tech when decorative, even with a name', () => {
		const { container } = render(<Avatar name="Sonny Dev" decorative />);

		expect(screen.queryByRole('img')).not.toBeInTheDocument();
		expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
		expect(container.firstChild).not.toHaveAttribute('aria-label');
	});

	test('keeps the initial of the name when decorative', () => {
		const { container } = render(<Avatar name="Sonny Dev" decorative />);
		expect(container.firstChild).toHaveTextContent('S');
	});

	test('reads the name once when a decorative avatar sits next to it', () => {
		render(
			<p>
				<Avatar name="Sonny Dev" decorative />
				<span>Sonny Dev</span>
			</p>
		);
		expect(screen.getAllByText('Sonny Dev')).toHaveLength(1);
		expect(screen.queryByLabelText('Sonny Dev')).not.toBeInTheDocument();
	});

	test('applies the requested size', () => {
		render(<Avatar name="Sonny" size="lg" />);
		expect(screen.getByRole('img')).toHaveClass('ms-h-12');
	});

	test('applies the requested color', () => {
		render(<Avatar name="Sonny" color="danger" />);
		expect(screen.getByRole('img')).toHaveClass('ms-bg-danger');
	});

	test('reads the pill radius family by default', () => {
		render(<Avatar name="Sonny" />);
		expect(screen.getByRole('img')).toHaveClass('ms-rounded-pill');
	});

	test('applies the requested radius', () => {
		render(<Avatar name="Sonny" radius="md" />);
		expect(screen.getByRole('img')).toHaveClass('ms-rounded-md');
	});

	test('drops color and radius classes when unstyled', () => {
		render(<Avatar name="Sonny" unstyled />);
		const avatar = screen.getByRole('img');
		expect(avatar).not.toHaveClass('ms-bg-primary');
		expect(avatar).not.toHaveClass('ms-rounded-full');
	});

	test('keeps its size when unstyled', () => {
		render(<Avatar name="Sonny" unstyled size="lg" />);
		expect(screen.getByRole('img')).toHaveClass('ms-h-12');
	});

	test('forwards a custom className', () => {
		render(<Avatar name="Sonny" className="custom" />);
		expect(screen.getByRole('img')).toHaveClass('custom');
	});

	describe('with a picture', () => {
		const SOURCE = 'https://github.com/Sonny93.png';

		test('renders the image instead of the initial', () => {
			const { container } = render(<Avatar name="Sonny" src={SOURCE} />);

			expect(container.querySelector('img')).toHaveAttribute('src', SOURCE);
			expect(screen.getByRole('img')).toHaveTextContent('');
		});

		test('drops the fill so it cannot ring the picture', () => {
			render(<Avatar name="Sonny" src={SOURCE} />);
			expect(screen.getByRole('img')).not.toHaveClass('ms-bg-primary');
		});

		test('stays clipped to its radius', () => {
			render(<Avatar name="Sonny" src={SOURCE} />);
			expect(screen.getByRole('img')).toHaveClass('ms-rounded-pill');
		});

		test('restores the fill when it falls back to the initial', () => {
			const { container } = render(<Avatar name="Sonny" src={SOURCE} />);
			const image = container.querySelector('img');
			if (!image) throw new Error('expected an image to be rendered');

			fireEvent.error(image);

			expect(screen.getByRole('img')).toHaveClass('ms-bg-primary');
		});

		test('keeps the name as the accessible label', () => {
			render(<Avatar name="Sonny Dev" src={SOURCE} />);
			expect(
				screen.getByRole('img', { name: 'Sonny Dev' })
			).toBeInTheDocument();
		});

		test('falls back to the initial when the image fails to load', () => {
			const { container } = render(<Avatar name="Sonny" src={SOURCE} />);
			const image = container.querySelector('img');
			if (!image) throw new Error('expected an image to be rendered');

			fireEvent.error(image);

			expect(container.querySelector('img')).not.toBeInTheDocument();
			expect(screen.getByRole('img')).toHaveTextContent('S');
		});

		test('retries when pointed at a different source', () => {
			const { container, rerender } = render(
				<Avatar name="Sonny" src={SOURCE} />
			);
			const image = container.querySelector('img');
			if (!image) throw new Error('expected an image to be rendered');
			fireEvent.error(image);

			rerender(<Avatar name="Sonny" src="https://example.com/other.png" />);

			expect(container.querySelector('img')).toHaveAttribute(
				'src',
				'https://example.com/other.png'
			);
		});
	});
});
