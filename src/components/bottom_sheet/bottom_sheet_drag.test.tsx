import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import {
	BottomSheet,
	type BottomSheetProps,
} from '#components/bottom_sheet/bottom_sheet';
import { useDismissGuard } from '#components/modal/use_dismiss_guard';

const PANEL_HEIGHT_PX = 400;
const FAR_DRAG_PX = 200;
const SHORT_DRAG_PX = 30;
const SLOW_STEP_MS = 100;

let clockMs = 0;

function GuardedBody({ isAllowed }: Readonly<{ isAllowed: boolean }>) {
	useDismissGuard(() => isAllowed);
	return <input aria-label="Message" />;
}

function renderSheet(props: Partial<BottomSheetProps> = {}) {
	const onClose = vi.fn<() => void>();
	const view = render(
		<BottomSheet isOpen onClose={onClose} title="Details" {...props}>
			{props.children ?? <p>Body</p>}
		</BottomSheet>
	);
	return { onClose, ...view };
}

function getDialog(): HTMLElement {
	return screen.getByRole('dialog', { name: 'Details' });
}

function getHandle(): HTMLElement {
	const handle = getDialog().querySelector<HTMLElement>('[data-sheet-handle]');
	if (!handle) throw new Error('No handle');
	return handle;
}

function getBody(): HTMLElement {
	const body = getDialog().querySelector<HTMLElement>('p')?.parentElement;
	if (!body) throw new Error('No body');
	return body;
}

function advanceClock(elapsedMs: number): void {
	clockMs += elapsedMs;
}

function touchAt(clientY: number, clientX = 0) {
	return {
		touches: [{ clientX, clientY }],
		changedTouches: [{ clientX, clientY }],
	};
}

function dragWithTouch(target: Element, distance: number): void {
	fireEvent.touchStart(target, touchAt(0));
	advanceClock(SLOW_STEP_MS);
	fireEvent.touchMove(target, touchAt(distance / 2));
	advanceClock(SLOW_STEP_MS);
	fireEvent.touchMove(target, touchAt(distance));
	advanceClock(SLOW_STEP_MS);
	fireEvent.touchEnd(target, touchAt(distance));
}

function dragHandle(distance: number): void {
	const handle = getHandle();
	const pointer = { pointerId: 1, isPrimary: true, clientX: 0 };
	fireEvent.pointerDown(handle, { ...pointer, clientY: 0 });
	advanceClock(SLOW_STEP_MS);
	fireEvent.pointerMove(handle, { ...pointer, clientY: distance / 2 });
	advanceClock(SLOW_STEP_MS);
	fireEvent.pointerMove(handle, { ...pointer, clientY: distance });
	advanceClock(SLOW_STEP_MS);
	fireEvent.pointerUp(handle, { ...pointer, clientY: distance });
}

function expectAtRest(): void {
	const dialog = getDialog();
	expect(dialog).not.toHaveAttribute('data-dragging');
	expect(dialog.style.getPropertyValue('--ms-sheet-drag-offset')).toBe('');
}

beforeEach(() => {
	clockMs = 0;
	vi.spyOn(performance, 'now').mockImplementation(() => clockMs);
	vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
		height: PANEL_HEIGHT_PX,
	} as DOMRect);
	vi.spyOn(HTMLElement.prototype, 'setPointerCapture').mockImplementation(
		() => {}
	);
});

afterEach(() => {
	vi.restoreAllMocks();
	vi.useRealTimers();
});

describe('BottomSheet handle drag', () => {
	test('should close when the handle is dragged past a quarter of the height', () => {
		const { onClose } = renderSheet();
		dragHandle(FAR_DRAG_PX);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	test('should keep the offset and dragging flag of a closing drag until the dialog ends', () => {
		const { onClose } = renderSheet();
		dragHandle(FAR_DRAG_PX);
		expect(onClose).toHaveBeenCalled();
		expect(getDialog()).toHaveAttribute('data-dragging');
		expect(getDialog().style.getPropertyValue('--ms-sheet-drag-offset')).toBe(
			`${FAR_DRAG_PX}px`
		);
	});

	test('should spring back and leave no offset when the drag is short and slow', () => {
		const { onClose } = renderSheet();
		dragHandle(SHORT_DRAG_PX);
		expect(onClose).not.toHaveBeenCalled();
		expectAtRest();
	});

	test('should follow the pointer with the offset while dragging', () => {
		renderSheet();
		const handle = getHandle();
		const pointer = { pointerId: 1, isPrimary: true, clientX: 0 };
		fireEvent.pointerDown(handle, { ...pointer, clientY: 0 });
		fireEvent.pointerMove(handle, { ...pointer, clientY: 60 });
		expect(getDialog()).toHaveAttribute('data-dragging');
		expect(getDialog().style.getPropertyValue('--ms-sheet-drag-offset')).toBe(
			'60px'
		);
	});

	test('should ignore a secondary pointer', () => {
		const { onClose } = renderSheet();
		fireEvent.pointerDown(getHandle(), {
			pointerId: 2,
			isPrimary: false,
			clientY: 0,
		});
		fireEvent.pointerMove(getHandle(), { pointerId: 2, clientY: FAR_DRAG_PX });
		fireEvent.pointerUp(getHandle(), { pointerId: 2, clientY: FAR_DRAG_PX });
		expect(onClose).not.toHaveBeenCalled();
		expectAtRest();
	});

	test('should close on a fast flick even over a short distance', () => {
		const { onClose } = renderSheet();
		const handle = getHandle();
		const pointer = { pointerId: 1, isPrimary: true, clientX: 0 };
		fireEvent.pointerDown(handle, { ...pointer, clientY: 0 });
		advanceClock(10);
		fireEvent.pointerMove(handle, { ...pointer, clientY: 20 });
		advanceClock(10);
		fireEvent.pointerUp(handle, { ...pointer, clientY: 40 });
		expect(onClose).toHaveBeenCalledTimes(1);
	});
});

describe('BottomSheet touch drag', () => {
	test('should close when the body at scroll top is dragged down past the threshold', () => {
		const { onClose } = renderSheet();
		dragWithTouch(screen.getByText('Body'), FAR_DRAG_PX);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	test('should close when the header is dragged down past the threshold', () => {
		const { onClose } = renderSheet();
		dragWithTouch(
			screen.getByRole('heading', { name: 'Details' }),
			FAR_DRAG_PX
		);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	test('should do nothing when the body is scrolled', () => {
		const { onClose } = renderSheet();
		getBody().scrollTop = 20;
		dragWithTouch(screen.getByText('Body'), FAR_DRAG_PX);
		expect(onClose).not.toHaveBeenCalled();
		expectAtRest();
	});

	test('should do nothing when the touch starts in the footer', () => {
		const { onClose } = renderSheet({
			footer: <button type="button">Send</button>,
		});
		dragWithTouch(screen.getByRole('button', { name: 'Send' }), FAR_DRAG_PX);
		expect(onClose).not.toHaveBeenCalled();
		expectAtRest();
	});

	test('should do nothing when the touch starts in an input', () => {
		const { onClose } = renderSheet({
			children: <input aria-label="Message" />,
		});
		dragWithTouch(screen.getByLabelText('Message'), FAR_DRAG_PX);
		expect(onClose).not.toHaveBeenCalled();
		expectAtRest();
	});

	test('should do nothing when the touch starts in an element opting out', () => {
		const { onClose } = renderSheet({
			children: <p data-sheet-no-drag="">Slider</p>,
		});
		dragWithTouch(screen.getByText('Slider'), FAR_DRAG_PX);
		expect(onClose).not.toHaveBeenCalled();
	});

	test('should do nothing when the touch starts in a scrolled nested scroller', () => {
		const { onClose } = renderSheet({
			children: (
				<div data-testid="scroller">
					<p>Inner</p>
				</div>
			),
		});
		screen.getByTestId('scroller').scrollTop = 10;
		dragWithTouch(screen.getByText('Inner'), FAR_DRAG_PX);
		expect(onClose).not.toHaveBeenCalled();
	});

	test('should do nothing when the move is upward', () => {
		const { onClose } = renderSheet();
		dragWithTouch(screen.getByText('Body'), -FAR_DRAG_PX);
		expect(onClose).not.toHaveBeenCalled();
		expectAtRest();
	});

	test('should do nothing when the move is mostly horizontal', () => {
		const { onClose } = renderSheet();
		const target = screen.getByText('Body');
		fireEvent.touchStart(target, touchAt(0, 0));
		fireEvent.touchMove(target, touchAt(20, 100));
		fireEvent.touchEnd(target, touchAt(150, 100));
		expect(onClose).not.toHaveBeenCalled();
	});

	test('should not react to touches when not dismissible', () => {
		const { onClose } = renderSheet({ dismissible: false });
		dragWithTouch(screen.getByText('Body'), FAR_DRAG_PX);
		expect(onClose).not.toHaveBeenCalled();
		expectAtRest();
	});

	test('should swallow the click that follows a drag', () => {
		renderSheet({ children: <button type="button">Action</button> });
		const onClick = vi.fn<() => void>();
		screen
			.getByRole('button', { name: 'Action' })
			.addEventListener('click', onClick);
		dragWithTouch(
			screen.getByRole('heading', { name: 'Details' }),
			FAR_DRAG_PX
		);
		fireEvent.click(screen.getByRole('button', { name: 'Action' }));
		expect(onClick).not.toHaveBeenCalled();
	});
});

describe('BottomSheet drag against a dismiss guard', () => {
	test('should spring back when the guard refuses the dismissal', () => {
		const { onClose } = renderSheet({
			children: <GuardedBody isAllowed={false} />,
		});
		dragWithTouch(
			screen.getByRole('heading', { name: 'Details' }),
			FAR_DRAG_PX
		);
		expect(onClose).not.toHaveBeenCalled();
		expectAtRest();
	});

	test('should close when the guard allows the dismissal', () => {
		const { onClose } = renderSheet({
			children: <GuardedBody isAllowed />,
		});
		dragWithTouch(
			screen.getByRole('heading', { name: 'Details' }),
			FAR_DRAG_PX
		);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	test('should spring back when the consumer keeps the sheet open after onClose', () => {
		vi.useFakeTimers();
		renderSheet();
		dragWithTouch(
			screen.getByRole('heading', { name: 'Details' }),
			FAR_DRAG_PX
		);
		expect(getDialog()).toHaveAttribute('data-dragging');
		act(() => {
			vi.advanceTimersByTime(200);
		});
		expectAtRest();
	});
});

describe('BottomSheet expandable', () => {
	test('should not render the full-screen button by default', () => {
		renderSheet();
		expect(
			screen.queryByRole('button', { name: 'Full screen' })
		).not.toBeInTheDocument();
	});

	test('should toggle its name and report the state without aria-pressed', () => {
		const onExpandedChange = vi.fn<(isExpanded: boolean) => void>();
		renderSheet({ expandable: true, onExpandedChange });
		fireEvent.click(screen.getByRole('button', { name: 'Full screen' }));
		const exitButton = screen.getByRole('button', { name: 'Exit full screen' });
		expect(exitButton).not.toHaveAttribute('aria-pressed');
		expect(onExpandedChange).toHaveBeenLastCalledWith(true);
		fireEvent.click(exitButton);
		expect(onExpandedChange).toHaveBeenLastCalledWith(false);
		expect(
			screen.getByRole('button', { name: 'Full screen' })
		).toBeInTheDocument();
	});

	test('should hide the handle while expanded', () => {
		renderSheet({ expandable: true });
		fireEvent.click(screen.getByRole('button', { name: 'Full screen' }));
		expect(getDialog().querySelector('[data-sheet-handle]')).toBeNull();
	});

	test('should start collapsed again on reopen', () => {
		const onClose = vi.fn<() => void>();
		const { rerender } = render(
			<BottomSheet isOpen onClose={onClose} title="Details" expandable>
				Body
			</BottomSheet>
		);
		fireEvent.click(screen.getByRole('button', { name: 'Full screen' }));
		rerender(
			<BottomSheet isOpen={false} onClose={onClose} title="Details" expandable>
				Body
			</BottomSheet>
		);
		rerender(
			<BottomSheet isOpen onClose={onClose} title="Details" expandable>
				Body
			</BottomSheet>
		);
		expect(
			screen.getByRole('button', { name: 'Full screen' })
		).toBeInTheDocument();
	});

	test('should report collapsed once when an expanded sheet closes', () => {
		const onClose = vi.fn<() => void>();
		const onExpandedChange = vi.fn<(isExpanded: boolean) => void>();
		const { rerender } = render(
			<BottomSheet
				isOpen
				onClose={onClose}
				title="Details"
				expandable
				onExpandedChange={onExpandedChange}
			>
				Body
			</BottomSheet>
		);
		fireEvent.click(screen.getByRole('button', { name: 'Full screen' }));
		rerender(
			<BottomSheet
				isOpen={false}
				onClose={onClose}
				title="Details"
				expandable
				onExpandedChange={onExpandedChange}
			>
				Body
			</BottomSheet>
		);
		expect(onExpandedChange.mock.calls).toEqual([[true], [false]]);
	});

	test('should close fully on Escape and on the close button while expanded', () => {
		const { onClose } = renderSheet({ expandable: true });
		fireEvent.click(screen.getByRole('button', { name: 'Full screen' }));
		fireEvent.keyDown(document, { key: 'Escape' });
		fireEvent.click(screen.getByRole('button', { name: 'Close' }));
		expect(onClose).toHaveBeenCalledTimes(2);
	});

	test('should collapse instead of closing when dragged past the threshold while expanded', () => {
		const onExpandedChange = vi.fn<(isExpanded: boolean) => void>();
		const { onClose } = renderSheet({ expandable: true, onExpandedChange });
		fireEvent.click(screen.getByRole('button', { name: 'Full screen' }));
		dragWithTouch(
			screen.getByRole('heading', { name: 'Details' }),
			FAR_DRAG_PX
		);
		expect(onClose).not.toHaveBeenCalled();
		expect(onExpandedChange).toHaveBeenLastCalledWith(false);
		expect(
			screen.getByRole('button', { name: 'Full screen' })
		).toBeInTheDocument();
		expectAtRest();
	});
});
