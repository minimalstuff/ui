import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ComponentProps, useState } from 'react';
import { expect, within } from 'storybook/test';

import { SegmentedControl } from '#components/segmented_control/segmented_control';
import { pressKeys, pressTab, setViewport } from '#storybook/browser_page.ts';

const VIEW_OPTIONS = [
	{ value: 'cover', label: 'Cover', icon: 'ms-icon-info' },
	{ value: 'list', label: 'List', icon: 'ms-icon-search' },
	{ value: 'ticket', label: 'Ticket', icon: 'ms-icon-check' },
];

function ControlledSegmentedControl(
	props: Readonly<ComponentProps<typeof SegmentedControl>>
) {
	const [value, setValue] = useState(props.value);

	return <SegmentedControl {...props} value={value} onChange={setValue} />;
}

const meta = {
	title: 'Components/SegmentedControl',
	component: SegmentedControl,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		size: { control: 'select', options: ['xs', 'sm', 'md', 'lg'] },
		labelVisibility: { control: 'select', options: ['always', 'wide'] },
		fullWidth: { control: 'boolean' },
		hideLegend: { control: 'boolean' },
		unstyled: { control: 'boolean', description: 'Strip built-in styling' },
	},
	args: {
		legend: 'View',
		options: VIEW_OPTIONS,
		value: 'cover',
		onChange: () => {},
	},
	render: (args) => <ControlledSegmentedControl {...args} />,
} satisfies Meta<typeof SegmentedControl>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Keyboard: Story = {
	render: (args) => (
		<div className="flex items-center gap-4">
			<button type="button">Before</button>
			<ControlledSegmentedControl {...args} />
			<button type="button">After</button>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const radio = (name: string) => canvas.getByRole('radio', { name });
		canvas.getByRole('button', { name: 'Before' }).focus();

		await pressTab();
		await expect(radio('Cover')).toHaveFocus();
		await expect(
			getComputedStyle(radio('Cover').closest('label') as Element).outlineStyle
		).toBe('solid');

		await pressKeys('{ArrowRight}');
		await expect(radio('List')).toHaveFocus();
		await expect(radio('List')).toBeChecked();

		await pressKeys('{ArrowLeft}');
		await expect(radio('Cover')).toBeChecked();

		await pressTab();
		await expect(canvas.getByRole('button', { name: 'After' })).toHaveFocus();
	},
};

export const WideLabels: Story = {
	args: { labelVisibility: 'wide' },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await setViewport(375, 700);

		const label = canvas.getByText('List');
		await expect(label.getBoundingClientRect().width).toBeLessThanOrEqual(1);
		await expect(canvas.getByRole('radio', { name: 'List' })).toBeEnabled();
		const option = label.closest('label') as Element;
		await expect(option.getBoundingClientRect().height).toBeGreaterThanOrEqual(
			24
		);

		await setViewport(1024, 700);
		await expect(label.getBoundingClientRect().width).toBeGreaterThan(1);
	},
};

export const AllSizes: Story = {
	render: (args) => (
		<div className="flex flex-col items-start gap-4">
			{(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
				<ControlledSegmentedControl
					{...args}
					key={size}
					size={size}
					legend={`View, size ${size}`}
				/>
			))}
		</div>
	),
};

export const FullWidth: Story = {
	args: { fullWidth: true },
	parameters: { layout: 'padded' },
};

export const DisabledOption: Story = {
	args: {
		options: [...VIEW_OPTIONS, { value: 'map', label: 'Map', disabled: true }],
	},
};

export const Unstyled: Story = {
	args: { unstyled: true },
};
