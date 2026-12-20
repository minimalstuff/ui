import { Button } from '#components/button/button';
import { Combobox } from '#components/combobox/combobox';
import { ConfirmModal } from '#components/modal/confirm_modal';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { UIProvider, type UILabels } from '#components/ui_provider/ui_provider';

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

function openConfirmation() {
	void ConfirmModal.call({
		title: 'Supprimer cet élément ?',
		children: 'Cette action est irréversible.',
	});
}

export function FrenchExample() {
	return (
		<UIProvider labels={FRENCH_LABELS}>
			<ModalProvider />
			<div lang="fr" className="flex w-80 flex-col gap-4">
				<Combobox
					label="Fruit"
					placeholder="Choisir un fruit..."
					options={FRUIT_OPTIONS}
				/>
				<Button onClick={openConfirmation}>Ouvrir la confirmation</Button>
			</div>
		</UIProvider>
	);
}
