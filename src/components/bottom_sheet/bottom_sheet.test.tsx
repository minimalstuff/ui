import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import {
	BottomSheet,
	type BottomSheetProps,
} from '#components/bottom_sheet/bottom_sheet';
import { ModalFooter } from '#components/modal/modal_footer';
import {
	installExitTransition,
	TEST_EXIT_SETTLE_MS,
} from '#components/shared/exit_test_style';

function renderSheet(props: Partial<BottomSheetProps> = {}) {
	const onClose = vi.fn<() => void>();
	const view = render(
		<BottomSheet isOpen onClose={onClose} title="Details" {...props}>
			{props.children ?? 'Body'}
		</BottomSheet>
	);
	return { onClose, ...view };
}

function pressEscape(): void {
	fireEvent.keyDown(document, { key: 'Escape' });
}

function getDialog(): HTMLElement {
	return screen.getByRole('dialog', { name: 'Details' });
}

function getBackdropWrapper(): HTMLElement {
	const wrapper = getDialog().parentElement;
	if (!wrapper) throw new Error('The dialog has no wrapper');
	return wrapper;
}

function getHandle(): HTMLElement | null {
	return getDialog().querySelector('[data-sheet-handle]');
}

function rerenderSheet(
	rerender: (ui: React.ReactElement) => void,
	props: Partial<BottomSheetProps>
) {
	rerender(
		<BottomSheet
			isOpen
			onClose={vi.fn<() => void>()}
			title="Details"
			{...props}
		>
			Body
		</BottomSheet>
	);
}

afterEach(() => {
	vi.useRealTimers();
});

describe('BottomSheet', () => {
	test('should name the dialog by its title and mark it modal', () => {
		renderSheet();
		expect(getDialog()).toHaveAttribute('aria-modal', 'true');
	});

	test('should render nothing when closed', () => {
		renderSheet({ isOpen: false });
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});

	test('should expose data-bottom-sheet on the panel', () => {
		renderSheet();
		expect(getDialog()).toHaveAttribute('data-bottom-sheet');
	});

	test('should have no axe violations when open with a footer', async () => {
		renderSheet({ footer: <button type="button">Send</button> });
		expect(await axe(document.body)).toHaveNoViolations();
	});

	test('should render the footer prop and a ModalFooter in the pinned footer', () => {
		renderSheet({
			footer: <button type="button">Send</button>,
			children: (
				<ModalFooter>
					<button type="button">Cancel</button>
				</ModalFooter>
			),
		});
		const dialog = getDialog();
		expect(dialog.lastElementChild).toContainElement(
			screen.getByRole('button', { name: 'Send' })
		);
		expect(dialog.lastElementChild).toContainElement(
			screen.getByRole('button', { name: 'Cancel' })
		);
	});
});

describe('BottomSheet dismissal', () => {
	test('should call onClose when the close button is clicked', () => {
		const { onClose } = renderSheet();
		fireEvent.click(screen.getByRole('button', { name: 'Close' }));
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	test('should call onClose when Escape is pressed', () => {
		const { onClose } = renderSheet();
		pressEscape();
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	test('should call onClose when the backdrop is clicked', () => {
		const { onClose } = renderSheet();
		fireEvent.click(getBackdropWrapper());
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	test('should not call onClose when the panel itself is clicked', () => {
		const { onClose } = renderSheet();
		fireEvent.click(getDialog());
		expect(onClose).not.toHaveBeenCalled();
	});

	test('should remove the close button and the handle when not dismissible', () => {
		renderSheet({ dismissible: false });
		expect(
			screen.queryByRole('button', { name: 'Close' })
		).not.toBeInTheDocument();
		expect(getHandle()).toBeNull();
	});

	test('should ignore Escape and backdrop clicks when not dismissible', () => {
		const { onClose } = renderSheet({ dismissible: false });
		pressEscape();
		fireEvent.click(getBackdropWrapper());
		expect(onClose).not.toHaveBeenCalled();
	});

	test('should keep a decorative handle that is hidden from assistive technology', () => {
		renderSheet();
		expect(getHandle()).toHaveAttribute('aria-hidden', 'true');
	});
});

describe('BottomSheet focus', () => {
	test('should focus the first tabbable element of the body on open', () => {
		renderSheet({ children: <input aria-label="Message" /> });
		expect(screen.getByLabelText('Message')).toHaveFocus();
	});

	test('should focus initialFocusRef on open', () => {
		const targetRef = createRef<HTMLButtonElement>();
		renderSheet({
			initialFocusRef: targetRef,
			children: (
				<>
					<button type="button">First</button>
					<button type="button" ref={targetRef}>
						Target
					</button>
				</>
			),
		});
		expect(screen.getByRole('button', { name: 'Target' })).toHaveFocus();
	});

	test('should return focus to the trigger on close', () => {
		function Harness({ isOpen }: Readonly<{ isOpen: boolean }>) {
			return (
				<>
					<button type="button">Open</button>
					<BottomSheet
						isOpen={isOpen}
						onClose={vi.fn<() => void>()}
						title="Details"
					>
						<input aria-label="Message" />
					</BottomSheet>
				</>
			);
		}
		const { rerender } = render(<Harness isOpen={false} />);
		const trigger = screen.getByRole('button', { name: 'Open' });
		trigger.focus();
		rerender(<Harness isOpen />);
		rerender(<Harness isOpen={false} />);
		expect(trigger).toHaveFocus();
	});
});

describe('BottomSheet at rest', () => {
	test('should carry no translate style nor drag offset while open', () => {
		renderSheet();
		const dialog = getDialog();
		expect(dialog.style.translate).toBe('');
		expect(dialog.style.transform).toBe('');
		expect(dialog.style.getPropertyValue('--ms-sheet-drag-offset')).toBe('');
		expect(dialog).not.toHaveAttribute('data-dragging');
	});
});

describe('BottomSheet virtual keyboard', () => {
	function mockVisualViewport(height: number, offsetTop: number) {
		const target = new EventTarget();
		const visualViewport = Object.assign(target, {
			height,
			offsetTop,
			scale: 1,
		});
		vi.stubGlobal('innerHeight', 800);
		Object.defineProperty(window, 'visualViewport', {
			configurable: true,
			value: visualViewport,
		});
		return visualViewport;
	}

	afterEach(() => {
		Reflect.deleteProperty(window, 'visualViewport');
		vi.unstubAllGlobals();
	});

	test('should write the keyboard inset and follow the visual viewport', () => {
		const visualViewport = mockVisualViewport(800, 0);
		renderSheet();
		const dialog = getDialog();
		expect(dialog.style.getPropertyValue('--ms-keyboard-inset')).toBe('0px');

		act(() => {
			visualViewport.height = 500.4;
			visualViewport.dispatchEvent(new Event('resize'));
		});
		expect(dialog.style.getPropertyValue('--ms-keyboard-inset')).toBe('300px');

		act(() => {
			visualViewport.offsetTop = 40;
			visualViewport.dispatchEvent(new Event('scroll'));
		});
		expect(dialog.style.getPropertyValue('--ms-keyboard-inset')).toBe('260px');
	});

	test('should keep the last inset under pinch zoom and update it again at scale 1', () => {
		const visualViewport = mockVisualViewport(800, 0);
		renderSheet();
		const dialog = getDialog();

		act(() => {
			visualViewport.scale = 2;
			visualViewport.height = 400;
			visualViewport.dispatchEvent(new Event('resize'));
		});
		expect(dialog.style.getPropertyValue('--ms-keyboard-inset')).toBe('0px');

		act(() => {
			visualViewport.scale = 1;
			visualViewport.height = 500;
			visualViewport.dispatchEvent(new Event('resize'));
		});
		expect(dialog.style.getPropertyValue('--ms-keyboard-inset')).toBe('300px');
	});

	test('should never write a negative inset', () => {
		mockVisualViewport(900, 0);
		renderSheet();
		expect(getDialog().style.getPropertyValue('--ms-keyboard-inset')).toBe(
			'0px'
		);
	});

	test('should stop listening once the sheet is closed', () => {
		const visualViewport = mockVisualViewport(800, 0);
		const removeListener = vi.spyOn(visualViewport, 'removeEventListener');
		const { rerender } = renderSheet();
		rerender(
			<BottomSheet isOpen={false} onClose={vi.fn<() => void>()} title="Details">
				Body
			</BottomSheet>
		);
		expect(removeListener).toHaveBeenCalledWith('resize', expect.any(Function));
		expect(removeListener).toHaveBeenCalledWith('scroll', expect.any(Function));
	});

	test('should render without visualViewport', () => {
		Object.defineProperty(window, 'visualViewport', {
			configurable: true,
			value: null,
		});
		renderSheet();
		expect(getDialog().style.getPropertyValue('--ms-keyboard-inset')).toBe('');
	});
});

describe('BottomSheet onExited', () => {
	test('should call onExited once after the exit duration when closed', () => {
		vi.useFakeTimers();
		const onExited = vi.fn<() => void>();
		const { rerender } = renderSheet({ onExited });
		rerender(
			<BottomSheet
				isOpen={false}
				onClose={vi.fn<() => void>()}
				title="Details"
				onExited={onExited}
			>
				Body
			</BottomSheet>
		);
		expect(onExited).not.toHaveBeenCalled();
		act(() => {
			vi.advanceTimersByTime(TEST_EXIT_SETTLE_MS);
		});
		expect(onExited).toHaveBeenCalledTimes(1);
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});

	test('should move focus to returnFocusRef on close even when the opener is still connected', () => {
		vi.useFakeTimers();
		const opener = document.createElement('button');
		const target = document.createElement('h1');
		target.tabIndex = -1;
		document.body.append(opener, target);
		opener.focus();
		const returnFocusRef = { current: target };
		const { rerender } = renderSheet({ returnFocusRef });

		rerenderSheet(rerender, { isOpen: false, returnFocusRef });

		expect(target).toHaveFocus();
		opener.remove();
		target.remove();
	});

	test('should fall back to the opener when returnFocusRef.current is null', () => {
		vi.useFakeTimers();
		const opener = document.createElement('button');
		document.body.appendChild(opener);
		opener.focus();
		const returnFocusRef = { current: null };
		const { rerender } = renderSheet({ returnFocusRef });

		rerenderSheet(rerender, { isOpen: false, returnFocusRef });

		expect(opener).toHaveFocus();
		opener.remove();
	});

	test('should fall back to main when nothing was focused at open', () => {
		vi.useFakeTimers();
		const main = document.createElement('main');
		document.body.appendChild(main);
		if (document.activeElement instanceof HTMLElement)
			document.activeElement.blur();
		const { rerender } = renderSheet();

		rerenderSheet(rerender, { isOpen: false });

		expect(main).toHaveFocus();
		main.remove();
	});
});

beforeEach(() => installExitTransition());
