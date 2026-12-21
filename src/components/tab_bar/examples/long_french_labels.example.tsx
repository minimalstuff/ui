import { FiveLinks } from '#components/tab_bar/examples/five_links.example';

const LONG_FRENCH_LABELS = [
	'Tableau de bord',
	'Notifications',
	'Messagerie',
	'Paramètres',
	'Bibliothèque',
];

export function LongFrenchLabelsExample() {
	return (
		<FiveLinks labels={LONG_FRENCH_LABELS} label="Main, long French labels" />
	);
}
