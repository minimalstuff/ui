import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Card } from '#components/card/card';
import { readStyle, withTokens } from '#testing/play_tokens.ts';

const OFFSET_PX = 120;

describe('Card component hooks', () => {
	it('should read the background, border and backdrop filter hooks', async () => {
		render(<Card>Body</Card>);
		const card = screen.getByText('Body');

		await withTokens(
			{
				'--ms-card-bg': 'rgb(1, 2, 3)',
				'--ms-card-border-color': 'rgb(4, 5, 6)',
				'--ms-card-backdrop-filter': 'blur(3px)',
			},
			() => {
				expect(readStyle(card, 'background-color')).toBe('rgb(1, 2, 3)');
				expect(readStyle(card, 'border-top-color')).toBe('rgb(4, 5, 6)');
				expect(readStyle(card, 'backdrop-filter')).toBe('blur(3px)');
			}
		);
	});

	it('should follow a semantic token set locally', () => {
		const { unmount } = render(
			<div className="[--ms-color-surface:rgb(9,8,7)] [--ms-color-border:rgb(3,2,1)]">
				<Card>Body</Card>
			</div>
		);
		const card = screen.getByText('Body');

		expect(readStyle(card, 'background-color')).toBe('rgb(9, 8, 7)');
		expect(readStyle(card, 'border-top-color')).toBe('rgb(3, 2, 1)');
		unmount();
	});

	it('should not be the containing block of a fixed child until the backdrop filter hook is set', async () => {
		const { unmount } = render(
			<div style={{ paddingLeft: OFFSET_PX, paddingTop: OFFSET_PX }}>
				<Card>
					<span
						data-testid="fixed-child"
						style={{ position: 'fixed', top: 0, left: 0 }}
					>
						Pinned
					</span>
				</Card>
			</div>
		);
		const child = screen.getByTestId('fixed-child');

		expect(readStyle(child.parentElement as Element, 'backdrop-filter')).toBe(
			'none'
		);
		expect(child.getBoundingClientRect().left).toBe(0);
		expect(child.getBoundingClientRect().top).toBe(0);
		await withTokens({ '--ms-card-backdrop-filter': 'blur(3px)' }, () =>
			expect(child.getBoundingClientRect().left).toBeGreaterThan(0)
		);
		unmount();
	});
});
