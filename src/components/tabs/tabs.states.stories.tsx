import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tabs, type TabItem } from '#components/tabs/tabs';
import { TABS_STATES } from '#components/tabs/tabs.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

type ItemOptions = {
	hasDisabledTab?: boolean;
	hasIcons?: boolean;
	hasBadge?: boolean;
};

function buildItems({
	hasDisabledTab,
	hasIcons,
	hasBadge,
}: Readonly<ItemOptions>): TabItem[] {
	return [
		{
			title: 'First',
			content: 'First panel',
			icon: hasIcons ? 'ms-icon-info' : undefined,
			badge: hasBadge ? '2 errors' : undefined,
		},
		{
			title: 'Second',
			content: 'Second panel',
			icon: hasIcons ? 'ms-icon-info' : undefined,
			disabled: hasDisabledTab,
		},
		{
			title: 'Third',
			content: 'Third panel',
			icon: hasIcons ? 'ms-icon-info' : undefined,
		},
	];
}

const meta = {
	title: 'Components/Tabs/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={TABS_STATES}
			render={({
				selectedIndex,
				hasDisabledTab,
				hasIcons,
				hasBadge,
				...props
			}) => (
				<Tabs
					{...props}
					aria-label="States"
					defaultIndex={selectedIndex}
					items={buildItems({ hasDisabledTab, hasIcons, hasBadge })}
				/>
			)}
		/>
	),
	play: ({ canvasElement }) => expectStatesRendered(canvasElement, TABS_STATES),
};
