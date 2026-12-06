import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { CheckboxOptions } from '#components/checkbox_options/checkbox_options';
import { Combobox } from '#components/combobox/combobox';
import { Input } from '#components/input/input';
import { ConfirmModal } from '#components/modal/confirm_modal';
import { Modal } from '#components/modal/modal';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { UIProvider } from '#components/ui_provider/ui_provider';

const OPTIONS = [
	{ value: 'a', label: 'Option A' },
	{ value: 'b', label: 'Option B' },
];

describe('UIProvider', () => {
	describe('without a provider', () => {
		test('should render the English close label when no provider is mounted', async () => {
			render(<ModalProvider />);
			act(() => {
				void Modal.call({ title: 'Hello', children: 'Body' });
			});

			expect(
				await screen.findByRole('button', { name: 'Close' })
			).toBeInTheDocument();
		});

		test('should render the English no-results text when no provider is mounted', async () => {
			render(<Combobox label="Country" options={OPTIONS} />);
			const input = screen.getByLabelText('Country');
			fireEvent.click(input);
			fireEvent.change(input, { target: { value: 'zzz' } });

			expect(
				await screen.findByText('No results found', {
					selector: '[role="status"]',
				})
			).toBeInTheDocument();
		});
	});

	describe('with labels', () => {
		test('should translate the modal close button when labels.close is provided', async () => {
			render(
				<UIProvider labels={{ close: 'Fermer' }}>
					<ModalProvider />
				</UIProvider>
			);
			act(() => {
				void Modal.call({ title: 'Hello', children: 'Body' });
			});

			expect(
				await screen.findByRole('button', { name: 'Fermer' })
			).toBeInTheDocument();
		});

		test('should translate the confirm button when labels.confirm is provided', async () => {
			render(
				<UIProvider labels={{ confirm: 'Confirmer' }}>
					<ModalProvider />
				</UIProvider>
			);
			act(() => {
				void ConfirmModal.call({ title: 'Sure?' });
			});

			expect(
				await screen.findByRole('button', { name: 'Confirmer' })
			).toBeInTheDocument();
		});

		test('should translate the cancel button when labels.cancel is provided', async () => {
			render(
				<UIProvider labels={{ cancel: 'Annuler' }}>
					<ModalProvider />
				</UIProvider>
			);
			act(() => {
				void ConfirmModal.call({ title: 'Sure?' });
			});

			expect(
				await screen.findByRole('button', { name: 'Annuler' })
			).toBeInTheDocument();
		});

		test('should translate the combobox no-results text when labels.noResults is provided', async () => {
			render(
				<UIProvider labels={{ noResults: 'Aucun résultat' }}>
					<Combobox label="Country" options={OPTIONS} />
				</UIProvider>
			);
			const input = screen.getByLabelText('Country');
			fireEvent.click(input);
			fireEvent.change(input, { target: { value: 'zzz' } });

			expect(
				await screen.findByText('Aucun résultat', {
					selector: '[role="status"]',
				})
			).toBeInTheDocument();
		});

		test('should translate the multi combobox search field when labels.search is provided', () => {
			render(
				<UIProvider labels={{ search: 'Rechercher' }}>
					<MultiCombobox label="Fruits" options={OPTIONS} />
				</UIProvider>
			);
			fireEvent.click(screen.getByRole('combobox', { name: 'Fruits' }));

			expect(screen.getByPlaceholderText('Rechercher')).toBeInTheDocument();
		});

		test('should translate the multi combobox clear button when labels.clear is provided', () => {
			render(
				<UIProvider labels={{ clear: 'Effacer' }}>
					<MultiCombobox
						label="Fruits"
						options={OPTIONS}
						defaultValues={['a']}
						maxSelectedValues={2}
					/>
				</UIProvider>
			);
			fireEvent.click(screen.getByRole('combobox', { name: 'Fruits' }));

			expect(
				screen.getByRole('button', { name: 'Effacer' })
			).toBeInTheDocument();
		});

		test('should translate the clear selection button when labels.clearSelection is provided', () => {
			render(
				<UIProvider labels={{ clearSelection: 'Vider la sélection' }}>
					<MultiCombobox
						label="Fruits"
						options={OPTIONS}
						defaultValues={['a']}
					/>
				</UIProvider>
			);

			expect(
				screen.getByRole('button', { name: 'Vider la sélection' })
			).toBeInTheDocument();
		});

		test('should translate the required suffix when labels.required is provided', () => {
			render(
				<UIProvider labels={{ required: 'obligatoire' }}>
					<CheckboxOptions options={OPTIONS} label="Consent" required />
				</UIProvider>
			);

			expect(
				screen.getByRole('group', { name: 'Consent (obligatoire)' })
			).toBeInTheDocument();
		});

		test('should build the theme toggle aria-label from labels.switchTheme when provided', () => {
			render(
				<UIProvider
					labels={{ switchTheme: (nextTheme) => `Vers : ${nextTheme}` }}
				>
					<ThemeToggle />
				</UIProvider>
			);

			expect(screen.getByRole('button')).toHaveAttribute(
				'aria-label',
				'Vers : light'
			);
		});
	});

	describe('precedence', () => {
		test('should prefer the explicit prop over the provider when both are set', async () => {
			render(
				<UIProvider labels={{ noResults: 'Aucun résultat' }}>
					<Combobox label="Country" options={OPTIONS} noResultsText="Nada" />
				</UIProvider>
			);
			const input = screen.getByLabelText('Country');
			fireEvent.click(input);
			fireEvent.change(input, { target: { value: 'zzz' } });

			expect(
				await screen.findByText('Nada', { selector: '[role="status"]' })
			).toBeInTheDocument();
		});

		test('should override a parent label when a nested provider sets the same key', async () => {
			render(
				<UIProvider labels={{ noResults: 'Aucun résultat' }}>
					<UIProvider labels={{ noResults: 'Sin resultados' }}>
						<Combobox label="Country" options={OPTIONS} />
					</UIProvider>
				</UIProvider>
			);
			const input = screen.getByLabelText('Country');
			fireEvent.click(input);
			fireEvent.change(input, { target: { value: 'zzz' } });

			expect(
				await screen.findByText('Sin resultados', {
					selector: '[role="status"]',
				})
			).toBeInTheDocument();
		});

		test('should keep the parent label when a key is undefined', async () => {
			render(
				<UIProvider labels={{ close: 'Fermer' }}>
					<UIProvider labels={{ close: undefined }}>
						<ModalProvider />
					</UIProvider>
				</UIProvider>
			);
			act(() => {
				void Modal.call({ title: 'Hello', children: 'Body' });
			});

			expect(
				await screen.findByRole('button', { name: 'Fermer' })
			).toBeInTheDocument();
		});

		test('should keep parent labels when a nested provider sets other keys', async () => {
			render(
				<UIProvider labels={{ noResults: 'Aucun résultat' }}>
					<UIProvider labels={{ search: 'Rechercher' }}>
						<Combobox label="Country" options={OPTIONS} />
					</UIProvider>
				</UIProvider>
			);
			const input = screen.getByLabelText('Country');
			fireEvent.click(input);
			fireEvent.change(input, { target: { value: 'zzz' } });

			expect(
				await screen.findByText('Aucun résultat', {
					selector: '[role="status"]',
				})
			).toBeInTheDocument();
		});
	});

	describe('announceFieldErrors', () => {
		test('should render the error as an alert by default', () => {
			render(<Input label="Email" error="Required" />);

			expect(screen.getByRole('alert')).toHaveTextContent('Required');
		});

		test('should render a non-live error when announceFieldErrors is false', () => {
			render(
				<UIProvider announceFieldErrors={false}>
					<Input label="Email" error="Required" />
				</UIProvider>
			);

			expect(screen.queryByRole('alert')).not.toBeInTheDocument();
		});

		test('should keep announcing errors when announceFieldErrors is true', () => {
			render(
				<UIProvider announceFieldErrors>
					<Input label="Email" error="Required" />
				</UIProvider>
			);

			expect(screen.getByRole('alert')).toBeInTheDocument();
		});

		test('should inherit false in a nested provider that does not set it', () => {
			render(
				<UIProvider announceFieldErrors={false}>
					<UIProvider labels={{ search: 'Rechercher' }}>
						<Input label="Email" error="Required" />
					</UIProvider>
				</UIProvider>
			);

			expect(screen.queryByRole('alert')).not.toBeInTheDocument();
		});

		test('should describe the input by the error text when announceFieldErrors is false', () => {
			render(
				<UIProvider announceFieldErrors={false}>
					<Input label="Email" error="Required" />
				</UIProvider>
			);

			expect(screen.getByLabelText('Email')).toHaveAccessibleDescription(
				'Required'
			);
		});

		test('should have no axe violations when errors are announced', async () => {
			const { container } = render(<Input label="Email" error="Required" />);

			expect(await axe(container)).toHaveNoViolations();
		});

		test('should have no axe violations when errors are not announced', async () => {
			const { container } = render(
				<UIProvider announceFieldErrors={false}>
					<Input label="Email" error="Required" />
				</UIProvider>
			);

			expect(await axe(container)).toHaveNoViolations();
		});
	});
});
