import { Badge } from '#components/badge/badge';
import { TabBar } from '#components/tab_bar/tab_bar';
import { TabBarButton } from '#components/tab_bar/tab_bar_button';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';

type MixedBarProps = {
	isMoreOpen?: boolean;
	label?: string;
};

export function MixedBar({
	isMoreOpen = false,
	label = 'Main',
}: Readonly<MixedBarProps>) {
	return (
		<TabBar aria-label={label}>
			<TabBarLink
				href="/"
				icon="i-mdi-home"
				aria-current={isMoreOpen ? undefined : 'page'}
			>
				Home
			</TabBarLink>
			<TabBarButton icon="i-mdi-magnify" aria-expanded={false}>
				Search
			</TabBarButton>
			<TabBarLink
				href="/sort"
				icon="i-mdi-cards"
				aria-label="Sort, 12 to sort"
				badge={
					<Badge shape="count" size="xs" color="neutral">
						12
					</Badge>
				}
			>
				Sort
			</TabBarLink>
			<TabBarButton
				icon="i-mdi-dots-horizontal"
				aria-expanded={isMoreOpen}
				aria-label="More, 3 to review"
				badge={
					<Badge shape="count" size="xs" color="warning" variant="solid">
						3
					</Badge>
				}
			>
				More
			</TabBarButton>
		</TabBar>
	);
}
