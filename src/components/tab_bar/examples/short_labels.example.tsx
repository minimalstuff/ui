import { FiveLinks } from '#components/tab_bar/examples/five_links';

const SHORT_LABELS = ['Home', 'Search', 'Inbox', 'Library', 'Profile'];

export function ShortLabelsExample() {
	return <FiveLinks labels={SHORT_LABELS} />;
}
