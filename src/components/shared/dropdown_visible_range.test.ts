import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { readVisibleRange } from '#components/shared/dropdown_visible_range';

const VIEWPORT_HEIGHT = 800;

type AncestorStyle = Partial<Record<string, string>>;

function appendAncestor(
	parent: HTMLElement,
	style: Readonly<AncestorStyle>,
	rect: Readonly<{ top: number; bottom: number }>
): HTMLElement {
	const ancestor = document.createElement('div');
	for (const [property, value] of Object.entries(style)) {
		ancestor.style.setProperty(property, value ?? '');
	}
	vi.spyOn(ancestor, 'getBoundingClientRect').mockReturnValue(rect as DOMRect);
	parent.append(ancestor);
	return ancestor;
}

function buildLayerUnder(
	ancestors: ReadonlyArray<[AncestorStyle, { top: number; bottom: number }]>
): HTMLElement {
	let parent: HTMLElement = document.body;
	for (const [style, rect] of ancestors) {
		parent = appendAncestor(parent, style, rect);
	}
	const layer = document.createElement('div');
	parent.append(layer);
	return layer;
}

describe('readVisibleRange', () => {
	beforeEach(() => {
		vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(
			VIEWPORT_HEIGHT
		);
	});

	afterEach(() => {
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
		document.body.replaceChildren();
	});

	test('should return the viewport when no ancestor is a containing block', () => {
		const layer = buildLayerUnder([
			[{ 'overflow-y': 'auto' }, { top: 100, bottom: 300 }],
		]);

		expect(readVisibleRange(layer)).toEqual({
			top: 0,
			bottom: VIEWPORT_HEIGHT,
		});
	});

	test('should use the visual viewport when there is one', () => {
		vi.stubGlobal('visualViewport', { offsetTop: 20, height: 300 });
		const layer = buildLayerUnder([]);

		expect(readVisibleRange(layer)).toEqual({ top: 20, bottom: 320 });
	});

	test('should be clipped by a transformed ancestor with hidden overflow', () => {
		const layer = buildLayerUnder([
			[
				{ transform: 'translateX(0)', 'overflow-y': 'hidden' },
				{ top: 50, bottom: 400 },
			],
		]);

		expect(readVisibleRange(layer)).toEqual({ top: 50, bottom: 400 });
	});

	test('should not be clipped by a containing block whose overflow is visible', () => {
		const layer = buildLayerUnder([
			[{ transform: 'translateX(0)' }, { top: 50, bottom: 400 }],
		]);

		expect(readVisibleRange(layer)).toEqual({
			top: 0,
			bottom: VIEWPORT_HEIGHT,
		});
	});

	test('should be clipped by the scrolling ancestors above the containing block', () => {
		const layer = buildLayerUnder([
			[{ 'overflow-y': 'auto' }, { top: 100, bottom: 500 }],
			[{ 'will-change': 'transform' }, { top: 150, bottom: 450 }],
		]);

		expect(readVisibleRange(layer)).toEqual({ top: 100, bottom: 500 });
	});

	test('should ignore the scrolling ancestors below the containing block', () => {
		const layer = buildLayerUnder([
			[{ transform: 'translateX(0)' }, { top: 0, bottom: 700 }],
			[{ 'overflow-y': 'auto' }, { top: 150, bottom: 450 }],
		]);

		expect(readVisibleRange(layer)).toEqual({
			top: 0,
			bottom: VIEWPORT_HEIGHT,
		});
	});

	test('should treat contain paint as both a containing block and a clip', () => {
		const layer = buildLayerUnder([
			[{ contain: 'paint' }, { top: 10, bottom: 90 }],
		]);

		expect(readVisibleRange(layer)).toEqual({ top: 10, bottom: 90 });
	});
});
