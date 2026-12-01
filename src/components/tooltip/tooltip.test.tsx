import '@testing-library/jest-dom/vitest';

import {
	act,
	fireEvent,
	render,
	screen,
	waitFor,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import {
	installExitTransition,
	TEST_EXIT_SETTLE_MS,
} from '#components/shared/exit_test_style';
import { Tooltip } from '#components/tooltip/tooltip';

const EXIT_ANIMATION_DURATION_MS = TEST_EXIT_SETTLE_MS;
const POINTER_LEAVE_GRACE_MS = 100;
const ENTER_FRAME_DURATION_MS = 20;

beforeEach(() => installExitTransition());

async function waitForEnterFrame() {
	await act(async () => {
		await vi.advanceTimersByTimeAsync(ENTER_FRAME_DURATION_MS);
	});
}

describe('Tooltip', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	test('is hidden by default', () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test('shows on mouse enter and hides after the exit animation on mouse leave', () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;

		act(() => {
			fireEvent.pointerEnter(wrapper);
		});
		expect(screen.getByRole('tooltip')).toHaveTextContent('Helpful text');

		act(() => {
			fireEvent.pointerLeave(wrapper);
		});
		expect(screen.getByRole('tooltip')).toBeInTheDocument();

		act(() => {
			vi.advanceTimersByTime(EXIT_ANIMATION_DURATION_MS);
		});
		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test('shows on focus and hides after the exit animation on blur', () => {
		render(
			<Tooltip content="Helpful text">
				<button>Focus me</button>
			</Tooltip>
		);
		const trigger = screen.getByRole('button');

		act(() => {
			trigger.focus();
		});
		expect(screen.getByRole('tooltip')).toHaveTextContent('Helpful text');

		act(() => {
			trigger.blur();
			vi.advanceTimersByTime(EXIT_ANIMATION_DURATION_MS);
		});
		act(() => {
			vi.advanceTimersByTime(EXIT_ANIMATION_DURATION_MS);
		});
		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test('should not show on focus when the focus is not keyboard-visible', () => {
		// oxlint-disable-next-line typescript/unbound-method -- invoked through Reflect.apply with the right `this`
		const originalMatches = Element.prototype.matches;
		const matchesSpy = vi
			.spyOn(Element.prototype, 'matches')
			.mockImplementation(function (this: Element, selector: string) {
				if (selector === ':focus-visible') return false;
				return Reflect.apply(originalMatches, this, [selector]);
			});
		render(
			<Tooltip content="Helpful text">
				<button>Focus me</button>
			</Tooltip>
		);

		act(() => {
			screen.getByRole('button').focus();
		});

		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
		matchesSpy.mockRestore();
	});

	test('should not show on touch hover', () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;

		act(() => {
			fireEvent.pointerEnter(wrapper, { pointerType: 'touch' });
		});

		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test('should show on pen pointer hover', () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;

		act(() => {
			fireEvent.pointerEnter(wrapper, { pointerType: 'pen' });
		});

		expect(screen.getByRole('tooltip')).toBeInTheDocument();
	});

	test('should show temporary content on tap after a touch pointer enter', () => {
		render(
			<Tooltip content="Copy" temporaryContent="Copied!" showOnClick>
				<button>Copy link</button>
			</Tooltip>
		);
		const trigger = screen.getByRole('button');

		act(() => {
			fireEvent.pointerEnter(trigger.parentElement as HTMLElement, {
				pointerType: 'touch',
			});
			fireEvent.click(trigger);
		});

		expect(screen.getByRole('tooltip')).toHaveTextContent('Copied!');
	});

	test('links the trigger to the tooltip via aria-describedby', () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const trigger = screen.getByRole('button');
		const wrapper = trigger.parentElement as HTMLElement;

		act(() => {
			fireEvent.pointerEnter(wrapper);
		});

		const tooltip = screen.getByRole('tooltip');
		expect(trigger).toHaveAttribute('aria-describedby', tooltip.id);
	});

	test('never shows when disabled', () => {
		render(
			<Tooltip content="Helpful text" disabled>
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;

		act(() => {
			fireEvent.pointerEnter(wrapper);
		});

		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test('should stay closed after re-enabling when disabled turned true while open', async () => {
		const { rerender } = render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;
		act(() => {
			fireEvent.pointerEnter(wrapper);
		});
		expect(screen.getByRole('tooltip')).toBeInTheDocument();

		rerender(
			<Tooltip content="Helpful text" disabled>
				<button>Hover me</button>
			</Tooltip>
		);
		await act(async () => {
			await vi.advanceTimersByTimeAsync(EXIT_ANIMATION_DURATION_MS);
		});
		rerender(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);

		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test('should stay closed after re-enabling when disabled turned true while focused', async () => {
		const { rerender } = render(
			<Tooltip content="Helpful text">
				<button>Focus me</button>
			</Tooltip>
		);
		act(() => {
			screen.getByRole('button').focus();
		});
		expect(screen.getByRole('tooltip')).toBeInTheDocument();

		rerender(
			<Tooltip content="Helpful text" disabled>
				<button>Focus me</button>
			</Tooltip>
		);
		await act(async () => {
			await vi.advanceTimersByTimeAsync(EXIT_ANIMATION_DURATION_MS);
		});
		rerender(
			<Tooltip content="Helpful text">
				<button>Focus me</button>
			</Tooltip>
		);

		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test('should open normally on a new hover when re-enabled after being disabled while open', () => {
		const { rerender } = render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;
		act(() => {
			fireEvent.pointerEnter(wrapper);
		});
		rerender(
			<Tooltip content="Helpful text" disabled>
				<button>Hover me</button>
			</Tooltip>
		);
		act(() => {
			vi.advanceTimersByTime(EXIT_ANIMATION_DURATION_MS);
		});
		rerender(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);

		act(() => {
			fireEvent.pointerEnter(wrapper);
		});

		expect(screen.getByRole('tooltip')).toHaveTextContent('Helpful text');
	});

	test('shows temporary content on click when showOnClick is set', () => {
		render(
			<Tooltip content="Copy" temporaryContent="Copied!" showOnClick>
				<button>Copy link</button>
			</Tooltip>
		);

		act(() => {
			fireEvent.click(screen.getByRole('button'));
		});

		expect(screen.getByRole('tooltip')).toHaveTextContent('Copied!');
	});

	test('reverts to the base content after temporaryDuration', () => {
		render(
			<Tooltip
				content="Copy"
				temporaryContent="Copied!"
				temporaryDuration={2000}
				showOnClick
			>
				<button>Copy link</button>
			</Tooltip>
		);

		act(() => {
			fireEvent.click(screen.getByRole('button'));
		});
		expect(screen.getByRole('tooltip')).toHaveTextContent('Copied!');

		act(() => {
			vi.advanceTimersByTime(2000 + EXIT_ANIMATION_DURATION_MS);
		});
		act(() => {
			vi.advanceTimersByTime(EXIT_ANIMATION_DURATION_MS);
		});
		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test('calls the child element onClick alongside the temporary content trigger', () => {
		const handleClick = vi.fn<() => void>();
		render(
			<Tooltip content="Copy" temporaryContent="Copied!" showOnClick>
				<button onClick={handleClick}>Copy link</button>
			</Tooltip>
		);

		act(() => {
			fireEvent.click(screen.getByRole('button'));
		});

		expect(handleClick).toHaveBeenCalledTimes(1);
	});

	test('stays visible after a fast leave-then-re-enter that cancels the pending unmount', async () => {
		vi.useRealTimers();
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;

		fireEvent.pointerEnter(wrapper);
		await waitFor(() =>
			expect(screen.getByRole('tooltip')).toHaveAttribute('data-state', 'open')
		);

		fireEvent.pointerLeave(wrapper);
		fireEvent.pointerEnter(wrapper);

		// Wait past the exit-animation duration: if the unmount hadn't been
		// cancelled, or `isVisible` were stuck false, this would fail either by
		// the tooltip disappearing or by never reaching "open" again.
		await new Promise((resolve) =>
			setTimeout(resolve, EXIT_ANIMATION_DURATION_MS)
		);
		await waitFor(() =>
			expect(screen.getByRole('tooltip')).toHaveAttribute('data-state', 'open')
		);
	});

	test('carries a closed-state translate class matching the requested position', () => {
		render(
			<Tooltip content="Helpful text" position="right">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;

		act(() => {
			fireEvent.pointerEnter(wrapper);
		});

		expect(screen.getByRole('tooltip')).toHaveClass('ms-tooltip-enter-right');
	});

	test('forwards a custom className to the wrapper', () => {
		render(
			<Tooltip content="Helpful text" className="custom">
				<button>Hover me</button>
			</Tooltip>
		);
		expect(screen.getByText('Hover me').parentElement).toHaveClass('custom');
	});

	test('should wrap the trigger in an inline-flex box so it adds no height under the baseline', () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement;
		expect(wrapper).toHaveClass('ms-inline-flex');
		expect(wrapper).not.toHaveClass('ms-inline-block');
	});

	test('forwards a ref to the wrapper alongside its own', () => {
		const ref = { current: null as HTMLSpanElement | null };
		render(
			<Tooltip content="Helpful text" ref={ref}>
				<button>Hover me</button>
			</Tooltip>
		);
		expect(ref.current).toBe(screen.getByText('Hover me').parentElement);
	});

	test('still shows on hover when a consumer ref is passed', () => {
		const ref = { current: null as HTMLSpanElement | null };
		render(
			<Tooltip content="Helpful text" ref={ref}>
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;

		fireEvent.pointerEnter(wrapper);

		expect(screen.getByRole('tooltip')).toBeInTheDocument();
	});

	test('Escape hides a tooltip shown via focus', async () => {
		render(
			<Tooltip content="Helpful text">
				<button>Focus me</button>
			</Tooltip>
		);
		const trigger = screen.getByRole('button');

		act(() => {
			trigger.focus();
		});
		await waitForEnterFrame();
		expect(screen.getByRole('tooltip')).toBeInTheDocument();

		act(() => {
			fireEvent.keyDown(document, { key: 'Escape' });
		});
		act(() => {
			vi.advanceTimersByTime(EXIT_ANIMATION_DURATION_MS);
		});
		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test('Escape hides a tooltip shown via mouse hover', async () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;

		act(() => {
			fireEvent.pointerEnter(wrapper);
		});
		await waitForEnterFrame();
		expect(screen.getByRole('tooltip')).toBeInTheDocument();

		act(() => {
			fireEvent.keyDown(document, { key: 'Escape' });
		});
		act(() => {
			vi.advanceTimersByTime(EXIT_ANIMATION_DURATION_MS);
		});
		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test('should prevent the default behavior of the Escape keydown event when the tooltip is shown', async () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;

		act(() => {
			fireEvent.pointerEnter(wrapper);
		});

		await waitForEnterFrame();

		const escapeEvent = new KeyboardEvent('keydown', {
			key: 'Escape',
			cancelable: true,
		});
		act(() => {
			document.dispatchEvent(escapeEvent);
		});

		expect(escapeEvent.defaultPrevented).toBe(true);
	});

	test('should close the tooltip when Escape is pressed before it becomes visible', async () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;
		act(() => {
			fireEvent.pointerEnter(wrapper);
		});
		expect(screen.getByRole('tooltip')).toHaveAttribute('data-state', 'closed');

		const escapeEvent = new KeyboardEvent('keydown', {
			key: 'Escape',
			cancelable: true,
		});
		act(() => {
			document.dispatchEvent(escapeEvent);
		});
		await waitForEnterFrame();

		expect(escapeEvent.defaultPrevented).toBe(true);
		expect(screen.getByRole('tooltip')).toHaveAttribute('data-state', 'closed');

		act(() => {
			vi.advanceTimersByTime(EXIT_ANIMATION_DURATION_MS);
		});
		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test('should not prevent the default behavior of the Escape keydown event when the tooltip is hidden', () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);

		const escapeEvent = new KeyboardEvent('keydown', {
			key: 'Escape',
			cancelable: true,
		});
		act(() => {
			document.dispatchEvent(escapeEvent);
		});

		expect(escapeEvent.defaultPrevented).toBe(false);
	});

	test('should not prevent the default behavior of the Escape keydown event when pressed during the exit animation', async () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;
		act(() => {
			fireEvent.pointerEnter(wrapper);
		});
		await waitForEnterFrame();
		act(() => {
			fireEvent.keyDown(document, { key: 'Escape' });
		});
		expect(screen.getByRole('tooltip')).toBeInTheDocument();

		const escapeEvent = new KeyboardEvent('keydown', {
			key: 'Escape',
			cancelable: true,
		});
		act(() => {
			document.dispatchEvent(escapeEvent);
		});

		expect(escapeEvent.defaultPrevented).toBe(false);
	});

	test('should be defaultPrevented before a document bubble listener sees Escape when the tooltip is shown', async () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;
		act(() => {
			fireEvent.pointerEnter(wrapper);
		});
		await waitForEnterFrame();
		const wasDefaultPrevented: boolean[] = [];
		const recordEscape = (event: KeyboardEvent) => {
			wasDefaultPrevented.push(event.defaultPrevented);
		};
		document.addEventListener('keydown', recordEscape);

		act(() => {
			fireEvent.keyDown(document, { key: 'Escape' });
		});
		document.removeEventListener('keydown', recordEscape);

		expect(wasDefaultPrevented).toEqual([true]);
	});

	test('should not capture the pointer when the tooltip is not hoverable', () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;
		act(() => {
			fireEvent.pointerEnter(wrapper);
		});

		expect(screen.getByRole('tooltip').parentElement).toHaveClass(
			'ms-pointer-events-none'
		);
	});

	test('should hide right after the exit animation when the pointer leaves the trigger and the tooltip is not hoverable', () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;
		act(() => {
			fireEvent.pointerEnter(wrapper);
		});

		act(() => {
			fireEvent.pointerLeave(wrapper);
			vi.advanceTimersByTime(EXIT_ANIMATION_DURATION_MS);
		});

		act(() => {
			vi.advanceTimersByTime(EXIT_ANIMATION_DURATION_MS);
		});
		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test('should capture the pointer when the tooltip is hoverable', () => {
		render(
			<Tooltip content="Helpful text" hoverable>
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;
		act(() => {
			fireEvent.pointerEnter(wrapper);
		});

		expect(screen.getByRole('tooltip').parentElement).not.toHaveClass(
			'ms-pointer-events-none'
		);
	});

	test('should stay visible when the pointer moves from the trigger onto the tooltip when hoverable', () => {
		render(
			<Tooltip content="Helpful text" hoverable>
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;
		act(() => {
			fireEvent.pointerEnter(wrapper);
		});
		const tooltipShell = screen.getByRole('tooltip')
			.parentElement as HTMLElement;

		act(() => {
			fireEvent.pointerLeave(wrapper);
			fireEvent.pointerEnter(tooltipShell);
			vi.advanceTimersByTime(
				POINTER_LEAVE_GRACE_MS + EXIT_ANIMATION_DURATION_MS
			);
		});

		expect(screen.getByRole('tooltip')).toBeInTheDocument();
	});

	test('should hide after the grace delay when the pointer leaves both the trigger and the tooltip when hoverable', () => {
		render(
			<Tooltip content="Helpful text" hoverable>
				<button>Hover me</button>
			</Tooltip>
		);
		const wrapper = screen.getByText('Hover me').parentElement as HTMLElement;
		act(() => {
			fireEvent.pointerEnter(wrapper);
		});
		const tooltipShell = screen.getByRole('tooltip')
			.parentElement as HTMLElement;
		act(() => {
			fireEvent.pointerLeave(wrapper);
			fireEvent.pointerEnter(tooltipShell);
			fireEvent.pointerLeave(tooltipShell);
		});
		expect(screen.getByRole('tooltip')).toBeInTheDocument();

		act(() => {
			vi.advanceTimersByTime(
				POINTER_LEAVE_GRACE_MS + EXIT_ANIMATION_DURATION_MS
			);
		});

		act(() => {
			vi.advanceTimersByTime(EXIT_ANIMATION_DURATION_MS);
		});
		expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
	});

	test("keeps the child's own aria-describedby when the tooltip is not shown", () => {
		render(
			<Tooltip content="Helpful text">
				<button aria-describedby="hint-id">Hover me</button>
			</Tooltip>
		);

		expect(screen.getByRole('button')).toHaveAttribute(
			'aria-describedby',
			'hint-id'
		);
	});

	test("merges the child's own aria-describedby with the tooltip id when shown", () => {
		render(
			<Tooltip content="Helpful text">
				<button aria-describedby="hint-id">Hover me</button>
			</Tooltip>
		);
		const trigger = screen.getByRole('button');
		const wrapper = trigger.parentElement as HTMLElement;

		act(() => {
			fireEvent.pointerEnter(wrapper);
		});

		const tooltip = screen.getByRole('tooltip');
		const describedBy = trigger.getAttribute('aria-describedby');
		expect(describedBy).toContain('hint-id');
		expect(describedBy).toContain(tooltip.id);
	});

	test('announces temporaryContent through a status region', () => {
		render(
			<Tooltip content="Copy" temporaryContent="Copied!" showOnClick>
				<button>Copy link</button>
			</Tooltip>
		);

		expect(screen.getByRole('status')).toHaveTextContent('');

		act(() => {
			fireEvent.click(screen.getByRole('button'));
		});

		expect(screen.getByRole('status')).toHaveTextContent('Copied!');
	});

	test('renders no status region when temporaryContent is undefined', () => {
		render(
			<Tooltip content="Helpful text">
				<button>Hover me</button>
			</Tooltip>
		);

		expect(screen.queryByRole('status')).not.toBeInTheDocument();
	});

	describe('describeChild', () => {
		function showTooltip(label: string) {
			const trigger = screen.getByRole('button', { name: label });
			act(() => {
				fireEvent.pointerEnter(trigger.parentElement as HTMLElement);
			});
			return trigger;
		}

		test('should not describe the trigger when auto and the text equals its aria-label', () => {
			render(
				<Tooltip content="Delete">
					<button aria-label="Delete" />
				</Tooltip>
			);
			expect(showTooltip('Delete')).not.toHaveAttribute('aria-describedby');
		});

		test('should ignore whitespace differences when comparing with the name', () => {
			render(
				<Tooltip content="  Delete  item ">
					<button aria-label="Delete item" />
				</Tooltip>
			);
			expect(showTooltip('Delete item')).not.toHaveAttribute(
				'aria-describedby'
			);
		});

		test('should not describe the trigger when auto and the text equals its text content', () => {
			render(
				<Tooltip content="Save">
					<button>Save</button>
				</Tooltip>
			);
			expect(showTooltip('Save')).not.toHaveAttribute('aria-describedby');
		});

		test('should describe the trigger when auto and the text differs from its name', () => {
			render(
				<Tooltip content="Removes the item">
					<button aria-label="Delete" />
				</Tooltip>
			);
			const trigger = showTooltip('Delete');
			expect(trigger).toHaveAttribute(
				'aria-describedby',
				screen.getByRole('tooltip').id
			);
		});

		test('should describe the trigger when true even if the text equals its name', () => {
			render(
				<Tooltip content="Delete" describeChild>
					<button aria-label="Delete" />
				</Tooltip>
			);
			const trigger = showTooltip('Delete');
			expect(trigger).toHaveAttribute(
				'aria-describedby',
				screen.getByRole('tooltip').id
			);
		});

		test('should not describe the trigger when false even if the text differs from its name', () => {
			render(
				<Tooltip content="Removes the item" describeChild={false}>
					<button aria-label="Delete" />
				</Tooltip>
			);
			expect(showTooltip('Delete')).not.toHaveAttribute('aria-describedby');
		});

		test.each([
			['auto', undefined],
			['true', true],
			['false', false],
		])(
			"should keep the caller's aria-describedby when describeChild is %s",
			(_label, describeChild) => {
				render(
					<Tooltip content="Delete" describeChild={describeChild}>
						<button aria-label="Delete" aria-describedby="hint-id" />
					</Tooltip>
				);
				expect(
					showTooltip('Delete').getAttribute('aria-describedby')
				).toContain('hint-id');
			}
		);

		test('should compare ReactNode content by its text', () => {
			render(
				<Tooltip
					content={
						<span>
							Del<b>ete</b>
						</span>
					}
				>
					<button aria-label="Delete" />
				</Tooltip>
			);
			expect(showTooltip('Delete')).not.toHaveAttribute('aria-describedby');
		});
	});

	describe('portal target', () => {
		function hoverTrigger(label: string) {
			const trigger = screen.getByRole('button', { name: label });
			act(() => {
				fireEvent.pointerEnter(trigger.parentElement as HTMLElement);
			});
		}

		test('should render the tooltip inside the trigger landmark when there is one', () => {
			render(
				<main data-testid="landmark">
					<Tooltip content="Help">
						<button>Hover me</button>
					</Tooltip>
				</main>
			);
			hoverTrigger('Hover me');
			expect(screen.getByTestId('landmark')).toContainElement(
				screen.getByRole('tooltip')
			);
		});

		test('should render the tooltip in the portalContainer when given', () => {
			const portalContainer = document.createElement('div');
			document.body.append(portalContainer);
			render(
				<main>
					<Tooltip content="Help" portalContainer={portalContainer}>
						<button>Hover me</button>
					</Tooltip>
				</main>
			);
			hoverTrigger('Hover me');
			expect(portalContainer).toContainElement(screen.getByRole('tooltip'));
			portalContainer.remove();
		});

		test('should render the tooltip in the body when there is no landmark', () => {
			render(
				<div data-testid="plain">
					<Tooltip content="Help">
						<button>Hover me</button>
					</Tooltip>
				</div>
			);
			hoverTrigger('Hover me');
			expect(screen.getByRole('tooltip').closest('[data-testid]')).toBeNull();
		});

		test('should have no axe region violations while shown inside a landmark', async () => {
			vi.useRealTimers();
			render(
				<main>
					<Tooltip content="Help">
						<button>Hover me</button>
					</Tooltip>
				</main>
			);
			hoverTrigger('Hover me');
			expect(
				await axe(document.body, { runOnly: ['region'] })
			).toHaveNoViolations();
		});
	});

	describe('unstyled', () => {
		async function showUnstyledTooltip() {
			render(
				<Tooltip content="Helpful text" unstyled panelClassName="custom-bubble">
					<button>Focus me</button>
				</Tooltip>
			);
			act(() => {
				screen.getByRole('button').focus();
			});
			await waitForEnterFrame();
			return screen.getByRole('tooltip');
		}

		test('should drop the visual classes of the bubble', async () => {
			const tooltip = await showUnstyledTooltip();

			for (const token of [
				'px-3',
				'py-1.5',
				'text-sm',
				'ms-text-on-surface-inverse',
				'ms-bg-surface-inverse',
				'shadow-lg',
				'rounded-lg',
				'opacity-100',
				'ms-tooltip-enter-top',
			]) {
				expect(tooltip).not.toHaveClass(token);
			}
		});

		test('should keep the positioning and behaviour of the bubble', async () => {
			const tooltip = await showUnstyledTooltip();

			expect(tooltip).toHaveAttribute('data-state', 'open');
			expect(tooltip.parentElement).toHaveClass(
				'ms-z-50',
				'ms-inline-block',
				'ms-pointer-events-none'
			);
			expect(screen.getByRole('button').parentElement).toHaveClass(
				'ms-inline-flex'
			);
		});

		test('should apply panelClassName to the tooltip element', async () => {
			const tooltip = await showUnstyledTooltip();
			expect(tooltip).toHaveClass('custom-bubble');
		});

		test('should not render the arrow', async () => {
			const tooltip = await showUnstyledTooltip();
			expect(tooltip.querySelector('.ms-rotate-45')).not.toBeInTheDocument();
			expect(tooltip.children).toHaveLength(0);
		});

		test('should show on pointer hover', () => {
			render(
				<Tooltip content="Helpful text" unstyled>
					<button>Hover me</button>
				</Tooltip>
			);
			act(() => {
				fireEvent.pointerEnter(
					screen.getByRole('button').parentElement as HTMLElement
				);
			});
			expect(screen.getByRole('tooltip')).toBeInTheDocument();
		});

		test('should hide on Escape', async () => {
			await showUnstyledTooltip();

			act(() => {
				fireEvent.keyDown(document, { key: 'Escape' });
			});
			act(() => {
				vi.advanceTimersByTime(EXIT_ANIMATION_DURATION_MS);
			});
			expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
		});

		test('should apply panelClassName without unstyled', async () => {
			render(
				<Tooltip content="Helpful text" panelClassName="custom-bubble">
					<button>Focus me</button>
				</Tooltip>
			);
			act(() => {
				screen.getByRole('button').focus();
			});
			await waitForEnterFrame();

			expect(screen.getByRole('tooltip')).toHaveClass(
				'custom-bubble',
				'ms-bg-surface-inverse'
			);
		});
	});
});
