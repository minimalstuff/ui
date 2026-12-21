import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Kbd } from '#components/kbd/kbd';
import { readStyle, withTokens } from '#testing/play_tokens.ts';

const COURIER = 'Courier New';

describe('Kbd component hooks', () => {
	it('should read every Kbd hook', async () => {
		render(<Kbd>ctrl</Kbd>);
		const kbd = screen.getByText('ctrl');

		await withTokens(
			{
				'--ms-kbd-bg': 'rgb(1, 2, 3)',
				'--ms-kbd-color': 'rgb(4, 5, 6)',
				'--ms-kbd-border-color': 'rgb(7, 8, 9)',
				'--ms-kbd-border-width': '3px',
				'--ms-kbd-font-size': '19px',
				'--ms-kbd-font-weight': '800',
				'--ms-kbd-radius': '9px',
				'--ms-kbd-text-transform': 'none',
				'--ms-kbd-font-family': COURIER,
			},
			() => {
				expect(readStyle(kbd, 'background-color')).toBe('rgb(1, 2, 3)');
				expect(readStyle(kbd, 'color')).toBe('rgb(4, 5, 6)');
				expect(readStyle(kbd, 'border-top-color')).toBe('rgb(7, 8, 9)');
				expect(readStyle(kbd, 'border-top-width')).toBe('3px');
				expect(readStyle(kbd, 'font-size')).toBe('19px');
				expect(readStyle(kbd, 'font-weight')).toBe('800');
				expect(readStyle(kbd, 'border-top-left-radius')).toBe('9px');
				expect(readStyle(kbd, 'text-transform')).toBe('none');
				expect(readStyle(kbd, 'font-family')).toContain(COURIER);
			}
		);
	});

	it('should keep the uppercase and monospace defaults when no hook is set', () => {
		render(<Kbd>ctrl</Kbd>);
		const kbd = screen.getByText('ctrl');

		expect(readStyle(kbd, 'text-transform')).toBe('uppercase');
		expect(readStyle(kbd, 'font-family')).toContain('monospace');
	});

	it('should let the radius prop beat the radius hook', async () => {
		render(<Kbd radius="none">ctrl</Kbd>);
		const kbd = screen.getByText('ctrl');

		await withTokens({ '--ms-kbd-radius': '9px' }, () =>
			expect(readStyle(kbd, 'border-top-left-radius')).toBe('0px')
		);
	});

	it('should follow a semantic token set locally', () => {
		const { unmount } = render(
			<Kbd className="[--ms-color-neutral-soft:rgb(9,8,7)] [--ms-color-ink-muted:rgb(6,5,4)] [--ms-color-border:rgb(3,2,1)] [--ms-font-size-xs:17px] [--ms-radius-selector:7px]">
				ctrl
			</Kbd>
		);
		const kbd = screen.getByText('ctrl');

		expect(readStyle(kbd, 'background-color')).toBe('rgb(9, 8, 7)');
		expect(readStyle(kbd, 'color')).toBe('rgb(6, 5, 4)');
		expect(readStyle(kbd, 'border-top-color')).toBe('rgb(3, 2, 1)');
		expect(readStyle(kbd, 'font-size')).toBe('17px');
		expect(readStyle(kbd, 'border-top-left-radius')).toBe('7px');
		unmount();
	});
});
