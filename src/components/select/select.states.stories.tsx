import type { Meta, StoryObj } from '@storybook/react-vite';

import { Select } from '#components/select/select';
import { SELECT_STATES } from '#components/select/select.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const OPTIONS = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'orange', label: 'Orange' },
];

const meta = {
	title: 'Components/Select/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={SELECT_STATES}
			render={(props) => (
				<div style={{ width: '16rem' }}>
					<Select label="Fruit" options={OPTIONS} {...props} />
				</div>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, SELECT_STATES),
};
