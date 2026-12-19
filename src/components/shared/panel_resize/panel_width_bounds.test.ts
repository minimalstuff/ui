import { describe, expect, test } from 'vitest';

import {
	clampPanelWidth,
	getNextPanelWidth,
	getPanelWidthBounds,
} from '#components/shared/panel_resize/panel_width_bounds';

const BOUNDS = { min: 280, max: 720 };
const DEFAULT_WIDTH = 420;

function getNext(currentWidth: number) {
	return getNextPanelWidth({
		currentWidth,
		defaultWidth: DEFAULT_WIDTH,
		bounds: BOUNDS,
	});
}

describe('getPanelWidthBounds', () => {
	test('should default to 280 and 720', () => {
		const bounds = getPanelWidthBounds({
			minWidth: undefined,
			maxWidth: undefined,
			viewportWidth: 1440,
		});

		expect(bounds).toEqual(BOUNDS);
	});

	test('should cap both bounds at the viewport minus 48px', () => {
		const bounds = getPanelWidthBounds({
			minWidth: 700,
			maxWidth: 900,
			viewportWidth: 700,
		});

		expect(bounds).toEqual({ min: 652, max: 652 });
	});
});

describe('clampPanelWidth', () => {
	test('should keep a width within the bounds', () => {
		expect(clampPanelWidth(100, BOUNDS)).toBe(280);
		expect(clampPanelWidth(900, BOUNDS)).toBe(720);
	});
});

describe('getNextPanelWidth', () => {
	test('should go from the default to the maximum', () => {
		expect(getNext(DEFAULT_WIDTH)).toBe(720);
	});

	test('should go from the maximum back to the minimum', () => {
		expect(getNext(720)).toBe(280);
	});

	test('should return undefined when the next stop is the default', () => {
		expect(getNext(280)).toBeUndefined();
	});

	test('should go to the next larger stop from a dragged width', () => {
		expect(getNext(500)).toBe(720);
	});
});
