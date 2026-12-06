import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import {
	BottomSheet,
	type BottomSheetProps,
} from '#components/bottom_sheet/bottom_sheet';

type TitledSheetProps = Extract<
	BottomSheetProps,
	{ title: NonNullable<React.ReactNode> }
>;

const viewportListeners = new Set<() => void>();
let isViewportWide = true;

function resizeViewport(width: 'phone' | 'wide'): void {
	act(() => {
		isViewportWide = width === 'wide';
		for (const listener of viewportListeners) listener();
	});
}

function stubViewport(): void {
	vi.stubGlobal('matchMedia', () => ({
		get matches() {
			return isViewportWide;
		},
		addEventListener: (_type: string, listener: () => void) =>
			viewportListeners.add(listener),
		removeEventListener: (_type: string, listener: () => void) =>
			viewportListeners.delete(listener),
	}));
}

function renderCenteredSheet(props: Partial<TitledSheetProps> = {}) {
	const onClose = vi.fn<() => void>();
	render(
		<BottomSheet
			isOpen
			onClose={onClose}
			title="Details"
			wideLayout="center"
			{...props}
		>
			<input aria-label="Score" />
		</BottomSheet>
	);
	return { onClose, dialog: screen.getByRole('dialog') };
}

function getHandle(dialog: HTMLElement): HTMLElement | null {
	return dialog.querySelector('[data-sheet-handle]');
}

function dragBodyByTouch(dialog: HTMLElement): void {
	const body = dialog.querySelector('[data-ms-slot="bottom-sheet-content"]');
	if (!body) throw new Error('The dialog has no body');
	const touchAt = (clientY: number) => ({
		touches: [{ clientX: 0, clientY }],
		changedTouches: [{ clientX: 0, clientY }],
	});
	fireEvent.touchStart(body, touchAt(0));
	fireEvent.touchMove(body, touchAt(200));
	fireEvent.touchMove(body, touchAt(400));
}

beforeEach(() => {
	isViewportWide = true;
	viewportListeners.clear();
	stubViewport();
});

afterEach(() => {
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe('BottomSheet centered layout from sm up', () => {
	test('should render a centered window with no handle', () => {
		const { dialog } = renderCenteredSheet();
		expect(dialog).toHaveAttribute('data-wide-layout', 'center');
		expect(dialog).toHaveClass(
			'ms-m-auto',
			'ms-modal-max-width-md',
			'ms-bottom-[var(--ms-keyboard-inset,0px)]',
			'ms-rounded-dialog'
		);
		expect(getHandle(dialog)).toBeNull();
	});

	test('should cap an explicit full radius at lg on all corners', () => {
		const { dialog } = renderCenteredSheet({ radius: 'full' });
		expect(dialog).toHaveClass('ms-rounded-lg');
	});

	test('should ignore a touch drag on the content', () => {
		const { dialog, onClose } = renderCenteredSheet();
		dragBodyByTouch(dialog);
		expect(dialog).not.toHaveAttribute('data-dragging');
		expect(onClose).not.toHaveBeenCalled();
	});

	test('should ignore expandable and warn about it', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		renderCenteredSheet({ expandable: true });
		expect(
			screen.queryByRole('button', { name: 'Full screen' })
		).not.toBeInTheDocument();
		expect(warn).toHaveBeenCalledWith(
			expect.stringContaining('`expandable` has no effect')
		);
	});
});

describe('BottomSheet centered layout without a title', () => {
	function renderUntitledSheet(isDismissible = true) {
		const onClose = vi.fn<() => void>();
		render(
			<BottomSheet
				isOpen
				onClose={onClose}
				aria-label="Actions"
				wideLayout="center"
				dismissible={isDismissible}
			>
				<p>Body</p>
			</BottomSheet>
		);
		return { onClose, dialog: screen.getByRole('dialog') };
	}

	test('should keep a close button for screen readers, out of the tab order', () => {
		const { onClose, dialog } = renderUntitledSheet();
		const button = screen.getByRole('button', { name: 'Close' });
		expect(button).toHaveClass('ms-sr-only');
		expect(button).toHaveAttribute('tabindex', '-1');
		expect(dialog).toHaveFocus();
		fireEvent.click(button);
		expect(onClose.mock.calls).toEqual([['handle']]);
	});

	test('should offer no close button when not dismissible', () => {
		renderUntitledSheet(false);
		expect(screen.queryByRole('button')).not.toBeInTheDocument();
	});
});

describe('BottomSheet centered layout below sm', () => {
	test('should stay a draggable sheet', () => {
		resizeViewport('phone');
		const { dialog } = renderCenteredSheet();
		expect(dialog).toHaveClass('ms-bottom-sheet-height-auto', 'ms-inset-x-0');
		expect(dialog).not.toHaveClass('ms-m-auto');
		expect(getHandle(dialog)).not.toBeNull();
		dragBodyByTouch(dialog);
		expect(dialog).toHaveAttribute('data-dragging');
	});
});

describe('BottomSheet crossing sm while open', () => {
	test('should switch layout without closing or losing focus', () => {
		resizeViewport('phone');
		const { dialog, onClose } = renderCenteredSheet();
		const input = screen.getByRole('textbox', { name: 'Score' });
		input.focus();

		resizeViewport('wide');
		expect(screen.getByRole('dialog')).toBe(dialog);
		expect(getHandle(dialog)).toBeNull();
		expect(input).toHaveFocus();

		resizeViewport('phone');
		expect(getHandle(dialog)).not.toBeNull();
		expect(input).toHaveFocus();
		expect(onClose).not.toHaveBeenCalled();
	});

	test('should give the dialog the focus a removed handle held', () => {
		resizeViewport('phone');
		const { dialog } = renderCenteredSheet({ handleLabel: 'Apply and close' });
		getHandle(dialog)?.focus();
		resizeViewport('wide');
		expect(dialog).toHaveFocus();
	});

	test('should abandon a drag in flight', () => {
		resizeViewport('phone');
		const { dialog, onClose } = renderCenteredSheet();
		dragBodyByTouch(dialog);
		resizeViewport('wide');
		expect(dialog).not.toHaveAttribute('data-dragging');
		expect(dialog.style.getPropertyValue('--ms-sheet-drag-offset')).toBe('');
		expect(onClose).not.toHaveBeenCalled();
	});
});
