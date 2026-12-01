import '@testing-library/jest-dom/vitest';

import { act, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'vitest';

import { ConfirmModal } from '#components/modal/confirm_modal';
import { Modal } from '#components/modal/modal';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { installExitTransition } from '#components/shared/exit_test_style';
import { UIProvider } from '#components/ui_provider/ui_provider';

beforeEach(() => installExitTransition());

function findSlot(slotName: string): HTMLElement {
	const element = document.querySelector<HTMLElement>(
		`[data-ms-slot="${slotName}"]`
	);
	if (!element) throw new Error(`No element has the slot ${slotName}.`);
	return element;
}

describe('Modal defaults', () => {
	test('should turn every call into a sheet on phones with the Takumi defaults', async () => {
		render(
			<UIProvider components={{ Modal: { phoneLayout: 'sheet' } }}>
				<ModalProvider />
			</UIProvider>
		);
		act(() => {
			void Modal.call({ title: 'Hello', children: 'Body' });
		});

		await screen.findByRole('dialog');

		expect(findSlot('modal-panel')).toHaveAttribute(
			'data-phone-layout',
			'sheet'
		);
	});

	test('should let the options of the call win over the provider', async () => {
		render(
			<UIProvider components={{ Modal: { phoneLayout: 'sheet' } }}>
				<ModalProvider />
			</UIProvider>
		);
		act(() => {
			void Modal.call({
				title: 'Hello',
				children: 'Body',
				phoneLayout: 'center',
			});
		});

		await screen.findByRole('dialog');

		expect(findSlot('modal-panel')).not.toHaveAttribute('data-phone-layout');
	});

	test('should concatenate the class of the provider and the class of the call', async () => {
		render(
			<UIProvider components={{ Modal: { panelClassName: 'from-provider' } }}>
				<ModalProvider />
			</UIProvider>
		);
		act(() => {
			void Modal.call({
				title: 'Hello',
				children: 'Body',
				panelClassName: 'from-call',
			});
		});

		await screen.findByRole('dialog');

		expect(findSlot('modal-panel')).toHaveClass('from-provider', 'from-call');
	});

	test('should merge the defaults of nested providers', async () => {
		render(
			<UIProvider
				components={{
					Modal: { phoneLayout: 'sheet', panelClassName: 'outer' },
				}}
			>
				<UIProvider components={{ Modal: { panelClassName: 'inner' } }}>
					<ModalProvider />
				</UIProvider>
			</UIProvider>
		);
		act(() => {
			void Modal.call({ title: 'Hello', children: 'Body' });
		});

		await screen.findByRole('dialog');

		expect(findSlot('modal-panel')).toHaveClass('outer', 'inner');
		expect(findSlot('modal-panel')).toHaveAttribute(
			'data-phone-layout',
			'sheet'
		);
	});

	test('should not apply the Modal defaults to a ConfirmModal', async () => {
		render(
			<UIProvider components={{ Modal: { panelClassName: 'leaked-default' } }}>
				<ModalProvider />
			</UIProvider>
		);
		act(() => {
			void ConfirmModal.call({ title: 'Sure?' });
		});

		await screen.findByRole('alertdialog');

		expect(findSlot('confirm-modal-panel')).not.toHaveClass('leaked-default');
	});
});

describe('Modal and ConfirmModal slots', () => {
	test('should name every part of a modal', async () => {
		render(<ModalProvider />);
		act(() => {
			void Modal.call({ title: 'Hello', children: 'Body' });
		});

		await screen.findByRole('dialog');

		for (const slotName of [
			'modal',
			'modal-backdrop',
			'modal-panel',
			'modal-header',
			'modal-title',
			'modal-close',
			'modal-content',
			'modal-footer',
		]) {
			expect(findSlot(slotName)).toBeInTheDocument();
		}
	});

	test('should keep every slot when the modal is unstyled', async () => {
		render(<ModalProvider />);
		act(() => {
			void Modal.call({ title: 'Hello', children: 'Body', unstyled: true });
		});

		await screen.findByRole('dialog');

		expect(findSlot('modal-panel')).toBeInTheDocument();
		expect(findSlot('modal-close')).toBeInTheDocument();
	});

	test('should name the close button after its parent, not after IconButton', async () => {
		render(<ModalProvider />);
		act(() => {
			void Modal.call({ title: 'Hello', children: 'Body' });
		});

		await screen.findByRole('dialog');

		expect(
			document.querySelector('[data-ms-slot="icon-button"]')
		).not.toBeInTheDocument();
	});

	test('should name every part of a confirm modal, its buttons included', async () => {
		render(<ModalProvider />);
		act(() => {
			void ConfirmModal.call({ title: 'Sure?' });
		});

		await screen.findByRole('alertdialog');

		for (const slotName of [
			'confirm-modal',
			'confirm-modal-backdrop',
			'confirm-modal-panel',
			'confirm-modal-header',
			'confirm-modal-title',
			'confirm-modal-icon',
			'confirm-modal-close',
			'confirm-modal-content',
			'confirm-modal-footer',
			'confirm-modal-confirm',
			'confirm-modal-cancel',
		]) {
			expect(findSlot(slotName)).toBeInTheDocument();
		}
		expect(
			document.querySelector('[data-ms-slot="button"]')
		).not.toBeInTheDocument();
	});
});
