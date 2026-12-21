import { FiveLinks } from '#components/tab_bar/examples/five_links.example';

const SIX_LONG_WORDS = [
	'Home',
	'Search',
	'Inbox',
	'Recherche avancée',
	'Paramètres',
	'Notifications',
];

export function LongWordsExample() {
	return <FiveLinks labels={SIX_LONG_WORDS} label="Main, long words" />;
}
