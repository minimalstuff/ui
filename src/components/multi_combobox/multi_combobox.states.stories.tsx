import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent, within } from 'storybook/test';

import { MultiCombobox } from '#components/multi_combobox/multi_combobox';
import { MULTI_COMBOBOX_STATES } from '#components/multi_combobox/multi_combobox.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const OPTIONS = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'cherry', label: 'Cherry' },
	{
		value: 'dragon-fruit',
		label: 'Dragon fruit with a very long and descriptive label',
	},
];

const EMPTY_OPEN_STATE_NAME = 'open empty';
const OPEN_STATE_NAME = 'open';

async function openState(
	canvasElement: Element,
	stateName: string
): Promise<void> {
	const state = canvasElement.querySelector<HTMLElement>(
		`[data-ms-state="${stateName}"]`
	);
	if (!state) throw new Error(`The ${stateName} state is not rendered`);
	await userEvent.click(within(state).getByRole('combobox'));
	await userEvent.keyboard('{ArrowDown}');
}

const meta = {
	title: 'Components/MultiCombobox/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={MULTI_COMBOBOX_STATES}
			render={(props) => (
				<div style={{ width: '16rem' }}>
					<MultiCombobox label="Fruits" options={OPTIONS} {...props} />
				</div>
			)}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, MULTI_COMBOBOX_STATES);
		await openState(canvasElement, EMPTY_OPEN_STATE_NAME);
		await openState(canvasElement, OPEN_STATE_NAME);
	},
};
