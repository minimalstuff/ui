import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { useDropdownViewportFit } from '#components/shared/use_dropdown_viewport_fit';

const VIEWPORT_WIDTH = 1000;
const VIEWPORT_HEIGHT = 600;

function Harness({ isOpen }: Readonly<{ isOpen: boolean }>) {
	const { layerRef, panelRef } = useDropdownViewportFit(isOpen);
	return (
		<div data-testid="anchor">
			<div ref={layerRef} data-testid="layer">
				<div ref={panelRef} data-testid="panel">
					<ul role="listbox" data-testid="listbox" />
				</div>
			</div>
		</div>
	);
}

function mockPanelRect(left: number, width: number) {
	vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
		left,
		right: left + width,
		width,
	} as DOMRect);
}

function mockVerticalRects(
	panelTop: number,
	panelHeight: number,
	anchorTop: number,
	onUnconstrainedPanelMeasure?: () => void
) {
	vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
		function (this: HTMLElement) {
			const isPanel = this.dataset.testid === 'panel';
			if (isPanel && this.style.maxHeight === '')
				onUnconstrainedPanelMeasure?.();
			return {
				left: 100,
				right: 400,
				width: 300,
				top: isPanel ? panelTop : anchorTop,
				height: isPanel ? panelHeight : 40,
			} as DOMRect;
		}
	);
}

function emulateScrollClampOnMeasure(listbox: HTMLElement): () => void {
	let scrollTop = 0;
	Object.defineProperty(listbox, 'scrollTop', {
		configurable: true,
		get: () => scrollTop,
		set: (value: number) => {
			scrollTop = value;
		},
	});
	return () => {
		scrollTop = 0;
	};
}

function renderPanel(isOpen = true): HTMLElement {
	const { getByTestId } = render(<Harness isOpen={isOpen} />);
	return getByTestId('panel');
}

describe('useDropdownViewportFit', () => {
	beforeEach(() => {
		vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(
			VIEWPORT_WIDTH
		);
		vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(
			VIEWPORT_HEIGHT
		);
	});

	afterEach(() => {
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
	});

	test('should leave no inline style when the panel fits', () => {
		mockPanelRect(100, 300);

		expect(renderPanel()).not.toHaveAttribute('style');
	});

	test('should move the panel left when it overflows the right edge', () => {
		mockPanelRect(800, 384);

		expect(renderPanel().style.left).toBe('-192px');
	});

	test('should cap the width and stop at the left gutter when wider than the viewport', () => {
		mockPanelRect(400, 1100);
		const panel = renderPanel();

		expect(panel.style.maxWidth).toBe('984px');
		expect(panel.style.minWidth).toBe('984px');
		expect(panel.style.left).toBe('-392px');
	});

	test('should not touch the panel while closed', () => {
		mockPanelRect(800, 384);

		expect(renderPanel(false)).not.toHaveAttribute('style');
	});

	test('should leave the panel untouched on resize when it still fits', () => {
		mockPanelRect(100, 300);
		const panel = renderPanel();

		window.dispatchEvent(new Event('resize'));

		expect(panel).not.toHaveAttribute('style');
	});

	test('should fit again when the panel is resized without a window resize', () => {
		const observers: ((entries: unknown[]) => void)[] = [];
		vi.stubGlobal(
			'ResizeObserver',
			class {
				constructor(callback: (entries: unknown[]) => void) {
					observers.push(callback);
				}
				observe() {}
				unobserve() {}
				disconnect() {}
			}
		);
		mockPanelRect(100, 300);
		const panel = renderPanel();
		mockPanelRect(800, 384);

		observers[0]([]);

		expect(panel.style.left).toBe('-192px');
	});

	test('should not accumulate the offset across resizes', () => {
		mockPanelRect(800, 384);
		const panel = renderPanel();

		window.dispatchEvent(new Event('resize'));

		expect(panel.style.left).toBe('-192px');
	});

	test('should leave the panel below the field when it has room', () => {
		mockVerticalRects(150, 200, 100);

		expect(renderPanel()).not.toHaveAttribute('style');
	});

	test('should open above the field when there is no room below and more above', () => {
		mockVerticalRects(520, 240, 480);
		const panel = renderPanel();

		expect(panel.style.bottom).toBe('100%');
		expect(panel.style.top).toBe('auto');
		expect(panel.style.maxHeight).toBe('');
	});

	test('should cap the height to the room above when the list is taller than it', () => {
		mockVerticalRects(420, 400, 380);
		const panel = renderPanel();

		expect(panel.style.bottom).toBe('100%');
		expect(panel.style.maxHeight).toBe('372px');
	});

	test('should stay below and cap the height when below has more room than above', () => {
		mockVerticalRects(120, 600, 80);
		const panel = renderPanel();

		expect(panel.style.bottom).toBe('');
		expect(panel.style.maxHeight).toBe('472px');
	});

	test('should use the visual viewport so an on-screen keyboard counts', () => {
		vi.stubGlobal('visualViewport', {
			offsetTop: 0,
			height: 300,
			addEventListener: vi.fn<() => void>(),
			removeEventListener: vi.fn<() => void>(),
		});
		mockVerticalRects(200, 200, 160);
		const panel = renderPanel();

		expect(panel.style.bottom).toBe('100%');
	});

	test('should fit again when a container scrolls', () => {
		mockVerticalRects(150, 200, 100);
		const panel = renderPanel();
		mockVerticalRects(520, 240, 480);

		window.dispatchEvent(new Event('scroll'));

		expect(panel.style.bottom).toBe('100%');
	});

	test('should place the layer exactly over the anchor', () => {
		vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
			function (this: HTMLElement) {
				const isLayer = this.dataset.testid === 'layer';
				return {
					left: isLayer ? 10 : 50,
					top: isLayer ? 20 : 70,
					right: 250,
					width: 200,
					height: 40,
				} as DOMRect;
			}
		);
		renderPanel();

		const layer = screen.getByTestId('layer');

		expect(layer.style.left).toBe('40px');
		expect(layer.style.top).toBe('50px');
		expect(layer.style.width).toBe('200px');
		expect(layer.style.height).toBe('40px');
	});

	test('should keep the listbox scroll position across a re-fit', () => {
		const { rerender } = render(<Harness isOpen={false} />);
		const panel = screen.getByTestId('panel');
		const listbox = screen.getByTestId('listbox');
		mockVerticalRects(120, 600, 80, emulateScrollClampOnMeasure(listbox));
		listbox.scrollTop = 120;
		rerender(<Harness isOpen />);

		window.dispatchEvent(new Event('resize'));

		expect(panel.style.maxHeight).toBe('472px');
		expect(listbox.scrollTop).toBe(120);
	});

	test('should clear the inline styles of the layer and the panel on close', () => {
		mockPanelRect(800, 384);
		const { rerender } = render(<Harness isOpen />);
		const panel = screen.getByTestId('panel');
		const layer = screen.getByTestId('layer');

		rerender(<Harness isOpen={false} />);

		expect(panel).not.toHaveAttribute('style');
		expect(layer).not.toHaveAttribute('style');
	});
});
