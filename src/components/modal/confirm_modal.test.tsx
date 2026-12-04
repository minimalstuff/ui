import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import {
	ConfirmModal,
	type ConfirmModalResponse,
} from '#components/modal/confirm_modal';
import { installExitTransition } from '#components/shared/exit_test_style';

describe('ConfirmModal during its exit', () => {
	let removeExitTransition: () => void;

	beforeEach(() => {
		removeExitTransition = installExitTransition();
	});

	afterEach(() => {
		removeExitTransition();
	});

	test('should be inert, ignore a click on Confirm and give focus back to the opener', async () => {
		const onConfirm = vi.fn<() => void>();
		render(
			<>
				<button type="button">Open</button>
				<ConfirmModal />
			</>
		);
		const opener = screen.getByRole('button', { name: 'Open' });
		opener.focus();
		act(() => {
			void ConfirmModal.call({ title: 'Delete item?', onConfirm });
		});
		await screen.findByText('Delete item?');
		const dialog = screen.getByRole('alertdialog');

		fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
		fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));

		expect(screen.getByRole('alertdialog', { hidden: true })).toBe(dialog);
		expect(dialog).toHaveAttribute('inert');
		expect(onConfirm).not.toHaveBeenCalled();
		expect(opener).toHaveFocus();
	});
});

describe('ConfirmModal', () => {
	test('renders title and default labels', async () => {
		render(<ConfirmModal />);

		act(() => {
			void ConfirmModal.call({ title: 'Delete item?' });
		});

		expect(await screen.findByText('Delete item?')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
	});

	test('renders custom labels', async () => {
		render(<ConfirmModal />);

		act(() => {
			void ConfirmModal.call({
				title: 'Delete item?',
				confirmLabel: 'Delete',
				cancelLabel: 'Keep it',
			});
		});

		expect(
			await screen.findByRole('button', { name: 'Delete' })
		).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Keep it' })).toBeInTheDocument();
	});

	test('clicking cancel resolves false', async () => {
		render(<ConfirmModal />);

		let result: Promise<ConfirmModalResponse> = Promise.resolve(false);
		act(() => {
			result = ConfirmModal.call({ title: 'Delete item?' });
		});
		await screen.findByText('Delete item?');

		fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

		await expect(result).resolves.toBe(false);
	});

	test('clicking confirm resolves true', async () => {
		render(<ConfirmModal />);

		let result: Promise<ConfirmModalResponse> = Promise.resolve(false);
		act(() => {
			result = ConfirmModal.call({ title: 'Delete item?' });
		});
		await screen.findByText('Delete item?');

		fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));

		await expect(result).resolves.toBe(true);
	});

	test('awaits onConfirm before resolving and disables actions while pending', async () => {
		let resolveConfirm: () => void = () => {};
		const onConfirm = vi.fn<() => Promise<void>>(
			() =>
				new Promise<void>((resolve) => {
					resolveConfirm = resolve;
				})
		);

		render(<ConfirmModal />);

		let result: Promise<ConfirmModalResponse> = Promise.resolve(false);
		act(() => {
			result = ConfirmModal.call({ title: 'Delete item?', onConfirm });
		});
		await screen.findByText('Delete item?');

		fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));

		expect(onConfirm).toHaveBeenCalledTimes(1);
		expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();

		act(() => {
			resolveConfirm();
		});

		await expect(result).resolves.toBe(true);
	});

	test('reports a rejected onConfirm to onError', async () => {
		const confirmError = new Error('network down');
		const onError = vi.fn<() => void>();

		render(<ConfirmModal />);

		act(() => {
			void ConfirmModal.call({
				title: 'Delete item?',
				onConfirm: () => Promise.reject(confirmError),
				onError,
			});
		});
		await screen.findByText('Delete item?');

		await act(async () => {
			fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
		});

		expect(onError).toHaveBeenCalledWith(confirmError);
	});

	test('stays open and re-enables its actions when onConfirm rejects', async () => {
		render(<ConfirmModal />);

		act(() => {
			void ConfirmModal.call({
				title: 'Delete item?',
				onConfirm: () => Promise.reject(new Error('network down')),
				onError: vi.fn<() => void>(),
			});
		});
		await screen.findByText('Delete item?');

		await act(async () => {
			fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
		});

		expect(screen.getByRole('button', { name: 'Cancel' })).toBeEnabled();
	});

	test('throws when calling without a mounted ConfirmModal root', () => {
		expect(() => {
			void ConfirmModal.call({ title: 'Delete item?' });
		}).toThrow('No <Root> found!');
	});

	test('throws when more than one ConfirmModal root is mounted', () => {
		render(
			<>
				<ConfirmModal />
				<ConfirmModal />
			</>
		);

		expect(() => {
			void ConfirmModal.call({ title: 'Delete item?' });
		}).toThrow('Multiple instances of <Root> found!');
	});

	test('accepts a custom close label', async () => {
		render(<ConfirmModal />);

		act(() => {
			void ConfirmModal.call({ title: 'Delete item?', closeLabel: 'Fermer' });
		});

		expect(await screen.findByLabelText('Fermer')).toBeInTheDocument();
	});

	test('announces itself as an alertdialog described by its body', async () => {
		render(<ConfirmModal />);

		act(() => {
			void ConfirmModal.call({
				title: 'Delete item?',
				children: 'This cannot be undone.',
			});
		});
		await screen.findByText('Delete item?');

		const alertDialog = screen.getByRole('alertdialog');
		const describedById = alertDialog.getAttribute('aria-describedby');
		expect(describedById).toBeTruthy();
		expect(document.getElementById(describedById as string)).toHaveTextContent(
			'This cannot be undone.'
		);
	});

	test('focuses Cancel first instead of the header close button', async () => {
		render(<ConfirmModal />);

		act(() => {
			void ConfirmModal.call({ title: 'Delete item?' });
		});
		await screen.findByText('Delete item?');

		expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
	});

	test('should move focus to returnFocusRef after confirm when the trigger was removed', async () => {
		render(
			<>
				<h1 tabIndex={-1}>Rows</h1>
				<ConfirmModal />
			</>
		);
		const trigger = document.createElement('button');
		document.body.appendChild(trigger);
		trigger.focus();
		const returnFocusRef = {
			current: screen.getByRole('heading', { name: 'Rows' }),
		};

		let result: Promise<ConfirmModalResponse> = Promise.resolve(false);
		act(() => {
			result = ConfirmModal.call({ title: 'Delete item?', returnFocusRef });
		});
		await screen.findByText('Delete item?');
		trigger.remove();
		fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
		await result;

		expect(returnFocusRef.current).toHaveFocus();
	});
});
