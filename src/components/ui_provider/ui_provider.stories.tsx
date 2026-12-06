import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { Card } from '#components/card/card';
import { Combobox } from '#components/combobox/combobox';
import { Input } from '#components/input/input';
import { ConfirmModal } from '#components/modal/confirm_modal';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { Tabs } from '#components/tabs/tabs';
import {
	UIProvider,
	type UIComponentDefaults,
	type UILabels,
} from '#components/ui_provider/ui_provider';

const FRENCH_LABELS: Partial<UILabels> = {
	close: 'Fermer',
	confirm: 'Confirmer',
	cancel: 'Annuler',
	noResults: 'Aucun résultat',
	clearSelection: 'Effacer la sélection',
	search: 'Rechercher',
	clear: 'Effacer',
	required: 'obligatoire',
	switchTheme: (nextTheme) => `Passer au thème ${nextTheme}`,
};

const FRUIT_OPTIONS = [
	{ value: 'apple', label: 'Pomme' },
	{ value: 'banana', label: 'Banane' },
	{ value: 'orange', label: 'Orange' },
];

function UIProviderDemo() {
	const handleOpenConfirm = () => {
		void ConfirmModal.call({
			title: 'Supprimer cet élément ?',
			children: 'Cette action est irréversible.',
		});
	};

	return (
		<div className="flex w-80 flex-col gap-4">
			<Combobox
				label="Fruit"
				placeholder="Choisir un fruit..."
				options={FRUIT_OPTIONS}
			/>
			<Button onClick={handleOpenConfirm}>Ouvrir la confirmation</Button>
		</div>
	);
}

const meta = {
	title: 'Components/UIProvider',
	component: UIProvider,
	parameters: {
		layout: 'centered',
		skipGlobalModalRoot: true,
	},
	tags: ['autodocs'],
	args: {
		labels: FRENCH_LABELS,
		children: null,
	},
	render: (args) => (
		<UIProvider {...args}>
			<ModalProvider />
			<UIProviderDemo />
		</UIProvider>
	),
} satisfies Meta<typeof UIProvider>;

export default meta;

type Story = StoryObj<typeof meta>;

export const French: Story = {};

export const WithoutFieldErrorAnnouncements: Story = {
	args: {
		announceFieldErrors: false,
	},
	render: (args) => (
		<UIProvider {...args}>
			<div className="w-80">
				<Input label="Email" error="Ce champ est obligatoire" />
			</div>
		</UIProvider>
	),
};

const COMPONENT_DEFAULTS = {
	Button: { variant: 'outline', color: 'neutral', size: 'sm' },
	Card: { padding: 'sm', radius: 'lg', headerClassName: 'ms-opacity-80' },
	Tabs: { variant: 'segmented', size: 'sm' },
	Input: { radius: 'full' },
} as const satisfies UIComponentDefaults;

function ComponentDefaultsDemo() {
	return (
		<div className="flex w-96 flex-col gap-4">
			<Card
				title="Defaults from the provider"
				description="Card, Button, Tabs and Input read components."
			>
				<div className="flex flex-col gap-4">
					<Input label="Name" placeholder="Rounded by the provider" />
					<Tabs
						aria-label="Sections"
						items={[
							{ title: 'One', content: 'First panel' },
							{ title: 'Two', content: 'Second panel' },
						]}
					/>
					<div className="flex gap-2">
						<Button>Provider look</Button>
						<Button variant="solid" color="primary" size="md">
							Instance look
						</Button>
					</div>
				</div>
			</Card>
		</div>
	);
}

/** Every component below reads its entry of `components`; the second button sets its own props, which win. */
export const ComponentDefaults: Story = {
	render: () => (
		<UIProvider components={COMPONENT_DEFAULTS}>
			<ComponentDefaultsDemo />
		</UIProvider>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(
			canvas.getByRole('button', { name: 'Provider look' })
		).toHaveAttribute('data-ms-slot', 'button');
		await expect(
			canvas.getByRole('button', { name: 'Provider look' })
		).not.toHaveClass('ms-bg-primary');
		await expect(
			canvas.getByRole('button', { name: 'Instance look' })
		).toHaveClass('ms-bg-primary');
		await expect(canvas.getByRole('tablist')).toHaveAttribute(
			'data-ms-slot',
			'tabs-list'
		);
	},
};
