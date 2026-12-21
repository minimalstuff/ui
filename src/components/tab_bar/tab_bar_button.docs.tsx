import { Badge } from '#components/badge/badge';
import { TabBar } from '#components/tab_bar/tab_bar';
import { TabBarButton } from '#components/tab_bar/tab_bar_button';
import {
	TAB_BAR_BUTTON_STATES,
	type TabBarButtonState,
} from '#components/tab_bar/tab_bar_button.states';
import { defineComponentDocs } from '#site/docs_format.ts';

export const tabBarButtonDocs = defineComponentDocs<TabBarButtonState>({
	name: 'TabBarButton',
	section: 'Display',
	summary:
		'An action of a `TabBar` that is not a destination, such as opening a search or a "More" sheet. Set `aria-expanded` while the surface it opens is shown: the item then looks like the current link.',
	nativeElement: 'button',
	render: ({ isExpanded = false, count, ...props }) => (
		<TabBar
			unstyled
			aria-label={`Button ${isExpanded ? 'expanded' : 'idle'} ${count ?? 'no count'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
		>
			<TabBarButton
				{...props}
				icon="ms-icon-info"
				aria-expanded={isExpanded}
				badge={
					count === undefined ? undefined : (
						<Badge shape="count" size="xs" color="warning" variant="solid">
							{count}
						</Badge>
					)
				}
			>
				More
			</TabBarButton>
		</TabBar>
	),
	controls: [
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'isExpanded' },
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
	],
	states: TAB_BAR_BUTTON_STATES,
	contrastPairs: ['ink', 'selected-ink', 'focus'],
	examples: [],
});
