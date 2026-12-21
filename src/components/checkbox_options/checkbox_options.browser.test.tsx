import { render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';

import { DayPickerExample } from '#components/checkbox_options/examples/day_picker.example';

const NARROW_VIEWPORT_WIDTH = 320;
const NARROW_VIEWPORT_HEIGHT = 640;

describe('CheckboxOptions', () => {
	const previousWidth = window.innerWidth;
	const previousHeight = window.innerHeight;

	afterEach(async () => {
		await page.viewport(previousWidth, previousHeight);
	});

	it('should wrap the day picker without scrolling the page when the screen is narrow', async () => {
		render(<DayPickerExample />);

		await page.viewport(NARROW_VIEWPORT_WIDTH, NARROW_VIEWPORT_HEIGHT);

		const root = document.documentElement;
		expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
	});
});
