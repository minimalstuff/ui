import { type UILabels } from '#components/ui_provider/ui_labels';
import { type Theme } from '#types/theme';

const THEME_NAMES: Record<Theme, string> = {
	light: 'clair',
	dark: 'sombre',
	system: 'système',
};

/** French translation of every `UILabels` entry, ready for `<UIProvider labels={FRENCH_UI_LABELS}>`. */
export const FRENCH_UI_LABELS: UILabels = {
	close: 'Fermer',
	enterFullScreen: 'Plein écran',
	exitFullScreen: 'Quitter le plein écran',
	confirm: 'Confirmer',
	cancel: 'Annuler',
	collapsePanel: 'Replier le panneau',
	showNavigation: 'Afficher la navigation',
	hideNavigation: 'Masquer la navigation',
	expandNavigation: 'Déplier la navigation',
	collapseNavigation: 'Replier la navigation',
	resizePanel: 'Redimensionner le panneau',
	resizePanelHint: 'Glisser ou cliquer pour redimensionner',
	noResults: 'Aucun résultat',
	clearSelection: 'Effacer la sélection',
	search: 'Rechercher',
	clear: 'Effacer',
	required: 'obligatoire',
	copied: 'Copié',
	loading: 'Chargement',
	copy: 'Copier',
	notifications: 'Notifications',
	closeNotification: 'Fermer la notification',
	charactersRemaining: (remainingCount) =>
		`${remainingCount} ${remainingCount > 1 ? 'caractères restants' : 'caractère restant'}`,
	switchTheme: (nextTheme) => `Passer au thème ${THEME_NAMES[nextTheme]}`,
	overflowCount: (hiddenCount) =>
		`+${hiddenCount} ${hiddenCount > 1 ? 'autres' : 'autre'}`,
	selectedCount: (selectedCount) =>
		`${selectedCount} ${selectedCount > 1 ? 'sélectionnés' : 'sélectionné'}`,
	maxSelectedHint: (maxSelectedValues) =>
		`Vous pouvez sélectionner jusqu'à ${maxSelectedValues} ${maxSelectedValues > 1 ? 'éléments' : 'élément'}`,
};
