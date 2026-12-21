import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useEffect, useState } from 'react';
import { describe, expect, it } from 'vitest';

import { useKeyboardScrollable } from '#hooks/use_keyboard_scrollable/use_keyboard_scrollable';

const SHOW_DELAY_MS = 300;
const SHORT_ITEM_COUNT = 2;
const LONG_ITEM_COUNT = 40;
const LIST_LABEL = 'Items';

function createItems(count: number): string[] {
	return Array.from({ length: count }, (_, index) => `Item ${index + 1}`);
}

function ScrollList({ itemCount }: Readonly<{ itemCount: number }>) {
	const { scrollableProps, focusClassName } = useKeyboardScrollable({
		label: LIST_LABEL,
	});

	return (
		<div
			{...scrollableProps}
			data-testid="scroll-container"
			style={{ height: '8rem', width: '16rem', overflowY: 'auto' }}
			className={focusClassName}
		>
			{createItems(itemCount).map((item) => (
				<p key={item}>{item}</p>
			))}
		</div>
	);
}

function DelayedScrollList() {
	const [isShown, setIsShown] = useState(false);

	useEffect(() => {
		const timeoutId = setTimeout(() => setIsShown(true), SHOW_DELAY_MS);
		return () => clearTimeout(timeoutId);
	}, []);

	if (!isShown) return <p>Loading...</p>;

	return <ScrollList itemCount={LONG_ITEM_COUNT} />;
}

describe('useKeyboardScrollable', () => {
	it('should leave a list that fits its container out of the tab order', async () => {
		const user = userEvent.setup();
		render(<ScrollList itemCount={SHORT_ITEM_COUNT} />);
		const container = screen.getByTestId('scroll-container');

		await user.tab();

		expect(container).not.toHaveAttribute('tabindex');
		expect(container).not.toHaveFocus();
	});

	it('should make a list that overflows focusable with an outline', async () => {
		const user = userEvent.setup();
		render(<ScrollList itemCount={LONG_ITEM_COUNT} />);
		const region = await screen.findByRole('region', { name: LIST_LABEL });

		await user.tab();

		expect(region).toHaveFocus();
		expect(getComputedStyle(region).outlineStyle).not.toBe('none');
	});

	it('should make a list that is shown late focusable once it overflows', async () => {
		const user = userEvent.setup();
		render(<DelayedScrollList />);
		const region = await screen.findByRole('region', { name: LIST_LABEL });

		await waitFor(() => {
			expect(region).toHaveAttribute('tabindex', '0');
		});
		await user.tab();

		expect(region).toHaveFocus();
	});
});
