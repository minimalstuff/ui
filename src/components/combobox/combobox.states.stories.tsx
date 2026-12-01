import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent, within } from 'storybook/test';

import { Combobox } from '#components/combobox/combobox';
import { COMBOBOX_STATES } from '#components/combobox/combobox.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const OPTIONS = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{
		value: 'dragon-fruit',
		label: 'Dragon fruit with a very long and descriptive label',
	},
];

const OPEN_STATE_SELECTOR = '[data-ms-state="open"]';

const meta = {
	title: 'Components/Combobox/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={COMBOBOX_STATES}
			render={(props) => (
				<div style={{ width: '16rem' }}>
					<Combobox label="Fruit" options={OPTIONS} {...props} />
				</div>
			)}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, COMBOBOX_STATES);
		const openState =
			canvasElement.querySelector<HTMLElement>(OPEN_STATE_SELECTOR);
		if (!openState) throw new Error('The open state is not rendered');
		await userEvent.click(within(openState).getByRole('combobox'));
		await userEvent.keyboard('{ArrowDown}');
	},
};
