import '@testing-library/jest-dom/vitest';

import {
	act,
	fireEvent,
	render,
	screen,
	waitFor,
} from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { Modal, type ModalProps } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';
import { installExitTransition } from '#components/shared/exit_test_style';

const MAX_RENDERS_BEFORE_LOOP_DETECTED = 50;

describe('Modal', () => {
	test('renders nothing when no call is active', () => {
		render(<Modal />);
		expect(screen.queryByRole('heading')).not.toBeInTheDocument();
	});

	test('renders title and children when called', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({ title: 'Hello', children: 'Body text' });
		});

		expect(await screen.findByText('Hello')).toBeInTheDocument();
		expect(screen.getByText('Body text')).toBeInTheDocument();
	});

	test('clicking the close button resolves the call', async () => {
		render(<Modal />);

		let result: Promise<void> = Promise.resolve();
		act(() => {
			result = Modal.call({ title: 'Hello', children: 'Body' });
		});
		await screen.findByText('Hello');

		fireEvent.click(screen.getByRole('button', { name: 'Close' }));

		await expect(result).resolves.toBeUndefined();
	});

	test('stays mounted after the call ends until the dialog and its backdrop end their transition', async () => {
		const removeTransition = installExitTransition();
		render(<Modal />);
		act(() => {
			void Modal.call({ title: 'Hello', children: 'Body' });
		});
		const dialog = await screen.findByRole('dialog');
		const backdrop = dialog.parentElement as HTMLElement;

		fireEvent.click(screen.getByRole('button', { name: 'Close' }));
		act(() => {
			dialog.dispatchEvent(new Event('transitionend', { bubbles: true }));
		});
		expect(screen.getByText('Hello')).toBeInTheDocument();
		act(() => {
			backdrop.dispatchEvent(new Event('transitionend', { bubbles: true }));
		});

		expect(screen.queryByText('Hello')).not.toBeInTheDocument();
		removeTransition();
	});

	test('pressing Escape resolves the call', async () => {
		render(<Modal />);

		let result: Promise<void> = Promise.resolve();
		act(() => {
			result = Modal.call({ title: 'Hello', children: 'Body' });
		});
		await screen.findByText('Hello');

		fireEvent.keyDown(document, { key: 'Escape' });

		await expect(result).resolves.toBeUndefined();
	});

	test('hides the close button when dismissible is false', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({ title: 'Hello', children: 'Body', dismissible: false });
		});
		await screen.findByText('Hello');

		expect(
			screen.queryByRole('button', { name: 'Close' })
		).not.toBeInTheDocument();
	});

	test('ignores Escape when dismissible is false', async () => {
		render(<Modal />);

		let ended = false;
		act(() => {
			void Modal.call({
				title: 'Hello',
				children: 'Body',
				dismissible: false,
			}).then(() => {
				ended = true;
			});
		});
		await screen.findByText('Hello');

		fireEvent.keyDown(document, { key: 'Escape' });

		expect(ended).toBe(false);
		expect(screen.getByText('Hello')).toBeInTheDocument();
	});

	test('ignores backdrop click when dismissible is false', async () => {
		render(<Modal />);

		let ended = false;
		act(() => {
			void Modal.call({
				title: 'Hello',
				children: 'Body',
				dismissible: false,
			}).then(() => {
				ended = true;
			});
		});
		await screen.findByText('Hello');

		fireEvent.click(screen.getByRole('dialog').parentElement as HTMLElement);

		expect(ended).toBe(false);
		expect(screen.getByText('Hello')).toBeInTheDocument();
	});

	test('exposes dialog semantics wired to the title', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({ title: 'Hello', children: 'Body' });
		});
		await screen.findByText('Hello');

		const dialog = screen.getByRole('dialog');
		expect(dialog).toHaveAttribute('aria-modal', 'true');
		expect(dialog).toHaveAttribute(
			'aria-labelledby',
			screen.getByText('Hello').id
		);
	});

	test('moves focus into the dialog when there is nothing focusable inside', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Hello',
				children: 'Body',
				dismissible: false,
			});
		});
		await screen.findByText('Hello');

		expect(screen.getByRole('dialog')).toHaveFocus();
	});

	test('focuses the first focusable field in the content instead of the close button', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Hello',
				children: <input type="text" aria-label="Name" />,
			});
		});
		await screen.findByText('Hello');

		expect(screen.getByRole('textbox', { name: 'Name' })).toHaveFocus();
	});

	test('does not steal focus back from a field with autoFocus', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Hello',
				children: <input type="text" aria-label="Name" autoFocus />,
			});
		});
		await screen.findByText('Hello');

		expect(screen.getByRole('textbox', { name: 'Name' })).toHaveFocus();
	});

	test('restores focus to the previously focused element on close', async () => {
		render(
			<>
				<button type="button">Open</button>
				<Modal />
			</>
		);
		const trigger = screen.getByRole('button', { name: 'Open' });
		trigger.focus();

		let result: Promise<void> = Promise.resolve();
		act(() => {
			result = Modal.call({ title: 'Hello', children: 'Body' });
		});
		await screen.findByText('Hello');

		fireEvent.click(screen.getByRole('button', { name: 'Close' }));
		await result;

		expect(trigger).toHaveFocus();
	});

	test('should leave focus where the app moved it when the call is ended', async () => {
		render(
			<>
				<button type="button">Open</button>
				<h1 tabIndex={-1}>Update required</h1>
				<Modal />
			</>
		);
		screen.getByRole('button', { name: 'Open' }).focus();
		const heading = screen.getByRole('heading', { name: 'Update required' });
		let result: Promise<void> = Promise.resolve();
		act(() => {
			result = Modal.call({ title: 'Hello', children: 'Body' });
		});
		await screen.findByText('Hello');

		act(() => {
			heading.focus();
			Modal.end();
		});
		await result;
		await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());

		expect(heading).toHaveFocus();
	});

	test('should return focus to the opener when stacked dialogs end together', async () => {
		render(
			<>
				<button type="button">Open</button>
				<Modal />
			</>
		);
		const opener = screen.getByRole('button', { name: 'Open' });
		opener.focus();
		act(() => {
			void Modal.call({ title: 'Settings', children: 'Body' });
		});
		await screen.findByText('Settings');
		act(() => {
			void Modal.call({ title: 'Discard changes?', children: 'Body' });
		});
		await screen.findByText('Discard changes?');

		act(() => {
			Modal.end();
		});
		await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());

		expect(opener).toHaveFocus();
	});

	test('should be inert while it exits', async () => {
		const removeExitTransition = installExitTransition();
		render(<Modal />);
		act(() => {
			void Modal.call({ title: 'Hello', children: 'Body' });
		});
		await screen.findByText('Hello');

		fireEvent.click(screen.getByRole('button', { name: 'Close' }));

		expect(screen.getByRole('dialog', { hidden: true })).toHaveAttribute(
			'inert'
		);
		removeExitTransition();
	});

	test('should move focus to returnFocusRef on close', async () => {
		render(
			<>
				<button type="button">Open</button>
				<h1 tabIndex={-1}>Page title</h1>
				<Modal />
			</>
		);
		screen.getByRole('button', { name: 'Open' }).focus();
		const returnFocusRef = {
			current: screen.getByRole('heading', { name: 'Page title' }),
		};

		let result: Promise<void> = Promise.resolve();
		act(() => {
			result = Modal.call({ title: 'Hello', children: 'Body', returnFocusRef });
		});
		await screen.findByText('Hello');
		fireEvent.click(screen.getByRole('button', { name: 'Close' }));
		await result;

		expect(returnFocusRef.current).toHaveFocus();
	});

	test('should fall back to main when the opener was removed and no returnFocusRef is given', async () => {
		render(
			<>
				<main />
				<Modal />
			</>
		);
		const opener = document.createElement('button');
		document.body.appendChild(opener);
		opener.focus();

		let result: Promise<void> = Promise.resolve();
		act(() => {
			result = Modal.call({ title: 'Hello', children: 'Body' });
		});
		await screen.findByText('Hello');
		opener.remove();
		fireEvent.click(screen.getByRole('button', { name: 'Close' }));
		await result;

		expect(screen.getByRole('main')).toHaveFocus();
	});

	test('should fall back to main when nothing was focused at open', async () => {
		render(
			<>
				<main />
				<Modal />
			</>
		);
		if (document.activeElement instanceof HTMLElement)
			document.activeElement.blur();

		let result: Promise<void> = Promise.resolve();
		act(() => {
			result = Modal.call({ title: 'Hello', children: 'Body' });
		});
		await screen.findByText('Hello');
		fireEvent.click(screen.getByRole('button', { name: 'Close' }));
		await result;

		expect(screen.getByRole('main')).toHaveFocus();
	});

	test('renders a ModalFooter as a pinned footer, outside the scrollable content region', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Hello',
				children: (
					<>
						Body text
						<ModalFooter>Footer text</ModalFooter>
					</>
				),
			});
		});

		const body = await screen.findByText('Body text');
		const footer = screen.getByText('Footer text');
		expect(footer).toBeInTheDocument();
		expect(body.closest('[role="dialog"]')).toContainElement(footer);
		// The footer's own container must not be the scrollable body region.
		expect(footer.closest('.ms-overflow-y-auto')).not.toBeInTheDocument();
	});

	test('renders a ModalFooter declared inside a nested content component', async () => {
		const NestedContent = () => (
			<>
				Body text
				<ModalFooter>Footer text</ModalFooter>
			</>
		);

		render(<Modal />);

		act(() => {
			void Modal.call({ title: 'Hello', children: <NestedContent /> });
		});

		expect(await screen.findByText('Body text')).toBeInTheDocument();
		const footer = screen.getByText('Footer text');
		expect(footer.closest('.ms-overflow-y-auto')).not.toBeInTheDocument();
	});

	test('should not loop when a render-prop child declares a ModalFooter with fresh children', async () => {
		let renderCount = 0;

		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Hello',
				children: () => {
					renderCount += 1;
					if (renderCount > MAX_RENDERS_BEFORE_LOOP_DETECTED) {
						throw new Error('Modal render prop re-invoked in a loop');
					}
					return (
						<>
							Body text
							<ModalFooter>
								<button type="button">Save {renderCount}</button>
							</ModalFooter>
						</>
					);
				},
			});
		});

		expect(await screen.findByText('Body text')).toBeInTheDocument();
		expect(renderCount).toBeLessThan(MAX_RENDERS_BEFORE_LOOP_DETECTED);
	});

	test('should render footer content declared via ModalFooter inside the dialog', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Hello',
				children: (
					<>
						Body text
						<ModalFooter>Footer text</ModalFooter>
					</>
				),
			});
		});

		const footer = await screen.findByText('Footer text');
		expect(screen.getByRole('dialog')).toContainElement(footer);
	});

	test('should not render an empty footer bar when no ModalFooter is declared', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({ title: 'Hello', children: 'Body text' });
		});
		const body = await screen.findByText('Body text');

		const footerSlot = body.nextElementSibling as HTMLElement;
		expect(footerSlot).toBeEmptyDOMElement();
		expect(footerSlot).toHaveClass('empty:ms-hidden');
	});

	test('should expose role alertdialog when role is alertdialog', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Hello',
				children: 'Body text',
				role: 'alertdialog',
			});
		});
		await screen.findByText('Body text');

		expect(screen.getByRole('alertdialog')).toBeInTheDocument();
	});

	test('should have no axe violations when an alertdialog modal is open', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Delete everything?',
				children: (
					<>
						This cannot be undone.
						<ModalFooter>
							<button type="button">Delete</button>
						</ModalFooter>
					</>
				),
				role: 'alertdialog',
				dismissible: false,
			});
		});
		await screen.findByText('This cannot be undone.');

		expect(await axe(document.body)).toHaveNoViolations();
	});

	test('should focus initialFocusRef on open when it is in the content', async () => {
		const rejectRef = createRef<HTMLButtonElement>();
		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Unknown host',
				initialFocusRef: rejectRef,
				children: (
					<>
						<button type="button">Copy</button>
						<button type="button" ref={rejectRef}>
							Reject
						</button>
					</>
				),
			});
		});
		await screen.findByText('Unknown host');

		expect(screen.getByRole('button', { name: 'Reject' })).toHaveFocus();
	});

	test('should focus initialFocusRef on open when it is in a ModalFooter', async () => {
		const rejectRef = createRef<HTMLButtonElement>();
		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Unknown host',
				initialFocusRef: rejectRef,
				children: (
					<>
						<button type="button">Copy</button>
						<ModalFooter>
							<button type="button" ref={rejectRef}>
								Reject
							</button>
							<button type="button">Accept</button>
						</ModalFooter>
					</>
				),
			});
		});
		await screen.findByText('Unknown host');

		expect(screen.getByRole('button', { name: 'Reject' })).toHaveFocus();
	});

	test('should focus the first tabbable footer button when the content has none', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({
				children: (
					<>
						Body text
						<ModalFooter>
							<button type="button">Accept</button>
						</ModalFooter>
					</>
				),
				'aria-label': 'Notice',
				dismissible: false,
			});
		});
		await screen.findByText('Body text');

		expect(screen.getByRole('button', { name: 'Accept' })).toHaveFocus();
	});

	test('throws when calling without a mounted Modal root', () => {
		expect(() => {
			void Modal.call({ title: 'Hello', children: 'Body' });
		}).toThrow('No <Root> found!');
	});

	test('throws when more than one Modal root is mounted', () => {
		render(
			<>
				<Modal />
				<Modal />
			</>
		);

		expect(() => {
			void Modal.call({ title: 'Hello', children: 'Body' });
		}).toThrow('Multiple instances of <Root> found!');
	});

	test('accepts a custom close label', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Hello',
				children: 'Body',
				closeLabel: 'Fermer',
			});
		});

		expect(await screen.findByLabelText('Fermer')).toBeInTheDocument();
	});

	test('should return focus to the opener when a child uses autoFocus', async () => {
		render(
			<>
				<button>Open</button>
				<Modal />
			</>
		);
		const opener = screen.getByRole('button', { name: 'Open' });
		opener.focus();

		act(() => {
			void Modal.call({
				title: 'Hello',
				children: <input aria-label="Name" autoFocus />,
			});
		});
		await screen.findByLabelText('Name');
		fireEvent.click(screen.getByRole('button', { name: 'Close' }));

		await waitFor(() => expect(opener).toHaveFocus());
	});

	test('should reject a Modal without a title or aria-label at the type level', () => {
		const assertTypes = () => {
			// @ts-expect-error neither title nor aria-label
			void Modal.call({ children: 'Body' });
			// @ts-expect-error title cannot be undefined without an aria-label
			void Modal.call({ title: undefined, children: 'Body' });
			// @ts-expect-error title cannot be null
			void Modal.call({ title: null, children: 'Body' });
			// @ts-expect-error title and aria-label are mutually exclusive
			void Modal.call({
				title: 'Hello',
				'aria-label': 'Notice',
				children: 'Body',
			});
			void Modal.call({ title: 'Hello', children: 'Body' });
			void Modal.call({ 'aria-label': 'Notice', children: 'Body' });
			({ 'aria-label': 'Notice', children: 'Body' }) satisfies ModalProps;
			Modal.update({ title: 'Updated' });
		};

		expect(assertTypes).toBeTypeOf('function');
	});

	test('should forward unstyled and the styling hooks to the dialog', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Hello',
				children: 'Body',
				unstyled: true,
				panelClassName: 'my-panel',
				backdropClassName: 'my-backdrop',
			});
		});

		const dialog = await screen.findByRole('dialog', { name: 'Hello' });
		expect(dialog).toHaveClass('my-panel');
		expect(dialog).not.toHaveClass('ms-shadow-dialog');
		expect(dialog.previousElementSibling).toHaveClass('my-backdrop');
	});

	test('should pass phoneLayout to the dialog when called with sheet', async () => {
		render(<Modal />);

		act(() => {
			void Modal.call({
				title: 'Sheet',
				children: 'Body',
				phoneLayout: 'sheet',
			});
		});

		expect(await screen.findByRole('dialog')).toHaveClass(
			'ms-modal-sheet-panel'
		);
	});
});
