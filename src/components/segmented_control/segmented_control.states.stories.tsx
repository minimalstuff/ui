import type { Meta, StoryObj } from '@storybook/react-vite';

import { SegmentedControl } from '#components/segmented_control/segmented_control';
import { SEGMENTED_CONTROL_STATES } from '#components/segmented_control/segmented_control.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/SegmentedControl/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function noop() {}

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={SEGMENTED_CONTROL_STATES}
			render={({ hasIcons, hasDisabledOption, ...props }) => (
				<SegmentedControl
					legend="View"
					{...props}
					value="cover"
					onChange={noop}
					options={[
						{
							value: 'cover',
							label: 'Cover',
							icon: hasIcons ? 'ms-icon-info' : undefined,
						},
						{
							value: 'list',
							label: 'List',
							icon: hasIcons ? 'ms-icon-search' : undefined,
							disabled: hasDisabledOption,
						},
					]}
				/>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, SEGMENTED_CONTROL_STATES),
};

export const NarrowWideLabels: Story = {
	parameters: { styleCheck: { conditions: [{ viewportWidth: 375 }] } },
	render: () => (
		<SegmentedControl
			legend="View"
			labelVisibility="wide"
			value="cover"
			onChange={noop}
			options={[
				{ value: 'cover', label: 'Cover', icon: 'ms-icon-info' },
				{ value: 'list', label: 'List', icon: 'ms-icon-search' },
			]}
		/>
	),
};
