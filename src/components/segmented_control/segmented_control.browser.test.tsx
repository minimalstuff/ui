import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';

import { KeyboardExample } from '#components/segmented_control/examples/keyboard.example';
import { WideLabelsExample } from '#components/segmented_control/examples/wide_labels.example';

const NARROW_VIEWPORT_WIDTH = 375;
const WIDE_VIEWPORT_WIDTH = 1024;
const VIEWPORT_HEIGHT = 700;
const MINIMUM_TARGET_HEIGHT_PX = 24;

function getRadio(name: string): HTMLElement {
	return screen.getByRole('radio', { name });
}

function getOptionOf(text: string): Element {
	const option = screen.getByText(text).closest('label');
	if (!option) throw new Error(`expected a label around ${text}`);
	return option;
}

describe('SegmentedControl', () => {
	const previousWidth = window.innerWidth;
	const previousHeight = window.innerHeight;

	afterEach(async () => {
		await page.viewport(previousWidth, previousHeight);
	});

	it('should enter the group once and move the selection with the arrow keys', async () => {
		render(<KeyboardExample />);
		screen.getByRole('button', { name: 'Before' }).focus();

		await userEvent.tab();
		expect(getRadio('Cover')).toHaveFocus();
		expect(getComputedStyle(getOptionOf('Cover')).outlineStyle).toBe('solid');

		await userEvent.keyboard('{ArrowRight}');
		expect(getRadio('List')).toHaveFocus();
		expect(getRadio('List')).toBeChecked();

		await userEvent.keyboard('{ArrowLeft}');
		expect(getRadio('Cover')).toBeChecked();

		await userEvent.tab();
		expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
	});

	it('should hide the label of an option with an icon only below the sm breakpoint when labels are wide', async () => {
		render(<WideLabelsExample />);
		await page.viewport(NARROW_VIEWPORT_WIDTH, VIEWPORT_HEIGHT);

		const label = screen.getByText('List');
		expect(label.getBoundingClientRect().width).toBeLessThanOrEqual(1);
		expect(getRadio('List')).toBeEnabled();
		expect(
			getOptionOf('List').getBoundingClientRect().height
		).toBeGreaterThanOrEqual(MINIMUM_TARGET_HEIGHT_PX);

		await page.viewport(WIDE_VIEWPORT_WIDTH, VIEWPORT_HEIGHT);
		expect(label.getBoundingClientRect().width).toBeGreaterThan(1);
	});
});
