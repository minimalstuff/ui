import { describe, expect, test } from 'vitest';

import {
	appendRecentSample,
	getDownwardVelocity,
	shouldCloseSheet,
} from '#components/bottom_sheet/sheet_drag_decision';

describe('shouldCloseSheet', () => {
	test('should close when released past a quarter of the panel height', () => {
		expect(
			shouldCloseSheet({ distance: 101, panelHeight: 400, velocity: 0 })
		).toBe(true);
	});

	test('should spring back when released at a quarter of the panel height or less and slowly', () => {
		expect(
			shouldCloseSheet({ distance: 100, panelHeight: 400, velocity: 0.1 })
		).toBe(false);
	});

	test('should close on a downward flick faster than 0.5 px/ms whatever the distance', () => {
		expect(
			shouldCloseSheet({ distance: 10, panelHeight: 400, velocity: 0.51 })
		).toBe(true);
	});

	test('should spring back on a flick of exactly 0.5 px/ms over a short distance', () => {
		expect(
			shouldCloseSheet({ distance: 10, panelHeight: 400, velocity: 0.5 })
		).toBe(false);
	});

	test('should spring back on an upward flick', () => {
		expect(
			shouldCloseSheet({ distance: 0, panelHeight: 400, velocity: -2 })
		).toBe(false);
	});
});

describe('getDownwardVelocity', () => {
	test('should return 0 without samples', () => {
		expect(getDownwardVelocity([])).toBe(0);
	});

	test('should return 0 when every sample shares the same time', () => {
		expect(
			getDownwardVelocity([
				{ y: 0, time: 10 },
				{ y: 50, time: 10 },
			])
		).toBe(0);
	});

	test('should measure over the last 100 ms only', () => {
		const samples = [
			{ y: 0, time: 0 },
			{ y: 400, time: 50 },
			{ y: 410, time: 150 },
		];
		expect(getDownwardVelocity(samples)).toBeCloseTo(0.1);
	});
});

describe('appendRecentSample', () => {
	test('should drop samples older than 100 ms before the new one', () => {
		const samples = appendRecentSample(
			[
				{ y: 0, time: 0 },
				{ y: 10, time: 60 },
			],
			{ y: 20, time: 150 }
		);
		expect(samples).toEqual([
			{ y: 10, time: 60 },
			{ y: 20, time: 150 },
		]);
	});
});
