import type { Meta, StoryObj } from '@storybook/react-vite';

import {
	CheckboxOptions,
	type CheckboxOption,
} from '#components/checkbox_options/checkbox_options';
import { CHECKBOX_OPTIONS_STATES } from '#components/checkbox_options/checkbox_options.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const PLAIN_OPTIONS: readonly CheckboxOption[] = [
	{ value: 'news', label: 'News' },
	{ value: 'offers', label: 'Offers' },
];

const RICH_OPTIONS: readonly CheckboxOption[] = [
	{
		value: 'news',
		label: 'News',
		description: 'Product announcements',
		icon: 'i-mdi-newspaper',
	},
	{
		value: 'offers',
		label: 'Offers',
		description: 'Discounts and deals',
		icon: 'i-mdi-tag',
	},
];

const ONE_DISABLED_OPTIONS: readonly CheckboxOption[] = [
	{ value: 'news', label: 'News' },
	{ value: 'offers', label: 'Offers', disabled: true },
];

const OPTIONS_BY_CONTENT = {
	plain: PLAIN_OPTIONS,
	rich: RICH_OPTIONS,
	'one-disabled': ONE_DISABLED_OPTIONS,
} as const;

const meta = {
	title: 'Components/CheckboxOptions/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={CHECKBOX_OPTIONS_STATES}
			render={({ content = 'plain', label, ...props }) => (
				<CheckboxOptions
					{...props}
					aria-label={label ? undefined : 'Topics'}
					label={label}
					options={OPTIONS_BY_CONTENT[content]}
				/>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, CHECKBOX_OPTIONS_STATES),
};
