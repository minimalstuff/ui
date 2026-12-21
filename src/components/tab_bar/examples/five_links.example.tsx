import { TabBar } from '#components/tab_bar/tab_bar';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';

const ICONS = [
	'i-mdi-home',
	'i-mdi-magnify',
	'i-mdi-inbox',
	'i-mdi-bookshelf',
	'i-mdi-account',
];
const HREFS = ['/', '/search', '/inbox', '/library', '/profile'];

type FiveLinksProps = {
	labels: readonly string[];
	label?: string;
};

export function FiveLinks({
	labels,
	label: barLabel = 'Main',
}: Readonly<FiveLinksProps>) {
	return (
		<TabBar aria-label={barLabel}>
			{labels.map((label, index) => (
				<TabBarLink
					key={label}
					href={HREFS[index] ?? `/more-${index}`}
					icon={ICONS[index] ?? 'i-mdi-circle'}
					aria-current={index === 0 ? 'page' : undefined}
				>
					{label}
				</TabBarLink>
			))}
		</TabBar>
	);
}
