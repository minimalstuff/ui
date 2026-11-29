import { describe, expect, test } from 'vitest';

import {
	appendRecentSample,
	getDownwardVelocity,
	shouldCloseSheet,
	shouldExpandSheet,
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

describe('shouldExpandSheet', () => {
	const sheet = { currentHeight: 400, fullHeight: 800 };

	test('should expand when it grew past a quarter of the room up to the full height', () => {
		expect(
			shouldExpandSheet({ ...sheet, growth: 101, upwardVelocity: 0 })
		).toBe(true);
	});

	test('should spring back at a quarter of the room or less and slowly', () => {
		expect(
			shouldExpandSheet({ ...sheet, growth: 100, upwardVelocity: 0.1 })
		).toBe(false);
	});

	test('should expand on an upward flick faster than 0.5 px/ms whatever the growth', () => {
		expect(
			shouldExpandSheet({ ...sheet, growth: 10, upwardVelocity: 0.51 })
		).toBe(true);
	});

	test('should spring back on a flick of exactly 0.5 px/ms over a short growth', () => {
		expect(
			shouldExpandSheet({ ...sheet, growth: 10, upwardVelocity: 0.5 })
		).toBe(false);
	});

	test('should not expand a sheet that already has the full height', () => {
		expect(
			shouldExpandSheet({
				currentHeight: 800,
				fullHeight: 800,
				growth: 0,
				upwardVelocity: 2,
			})
		).toBe(false);
	});
});
