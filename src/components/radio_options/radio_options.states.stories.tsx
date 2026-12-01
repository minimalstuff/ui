import type { Meta, StoryObj } from '@storybook/react-vite';

import {
	RadioOptions,
	type RadioOption,
} from '#components/radio_options/radio_options';
import { RADIO_OPTIONS_STATES } from '#components/radio_options/radio_options.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const PLAIN_OPTIONS: readonly RadioOption[] = [
	{ value: 'standard', label: 'Standard' },
	{ value: 'express', label: 'Express' },
];

const RICH_OPTIONS: readonly RadioOption[] = [
	{
		value: 'standard',
		label: 'Standard',
		description: 'Delivered in five days',
		icon: 'i-mdi-truck',
	},
	{
		value: 'express',
		label: 'Express',
		description: 'Delivered tomorrow',
		icon: 'i-mdi-flash',
	},
];

const ONE_DISABLED_OPTIONS: readonly RadioOption[] = [
	{ value: 'standard', label: 'Standard' },
	{ value: 'express', label: 'Express', disabled: true },
];

const OPTIONS_BY_CONTENT = {
	plain: PLAIN_OPTIONS,
	rich: RICH_OPTIONS,
	'one-disabled': ONE_DISABLED_OPTIONS,
} as const;

const meta = {
	title: 'Components/RadioOptions/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={RADIO_OPTIONS_STATES}
			render={({ content = 'plain', label, ...props }) => (
				<RadioOptions
					{...props}
					aria-label={label ? undefined : 'Delivery method'}
					label={label}
					options={OPTIONS_BY_CONTENT[content]}
				/>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, RADIO_OPTIONS_STATES),
};
