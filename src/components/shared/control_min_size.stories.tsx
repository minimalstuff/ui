import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { IconButton } from '#components/icon_button/icon_button';
import { Input } from '#components/input/input';
import { Select } from '#components/select/select';
import { Tabs } from '#components/tabs/tabs';

const TOUCH_TARGET_PX = 44;

const SELECT_OPTIONS = [{ value: 'a', label: 'Option A' }];
const TAB_ITEMS = [
	{ title: 'One', content: 'First' },
	{ title: 'Two', content: 'Second' },
];

function Controls({ caption }: Readonly<{ caption: string }>) {
	return (
		<div className="flex flex-col items-start gap-4 p-6">
			<p className="text-sm text-gray-600 dark:text-gray-400">{caption}</p>
			<Button>Save</Button>
			<IconButton icon="i-mdi-close" aria-label="Close" />
			<Input aria-label="Name" />
			<Select aria-label="Choice" options={SELECT_OPTIONS} />
			<Tabs items={TAB_ITEMS} />
		</div>
	);
}

const meta = {
	title: 'Foundations/Touch targets',
	component: Controls,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component:
					'Foundations hold the conventions that apply across the whole library rather than to one component. This page covers the opt-in `--ms-control-min-height` variable. Unset, controls keep their size. Set, for example to `2.75rem` under `@media (pointer: coarse)`, `Button`, `IconButton`, `Input`, `Select`, `Combobox`, `MultiCombobox` and `Tabs` grow to at least 44 px (WCAG 2.5.5). See the "Touch targets" section of the README.',
			},
		},
	},
	args: { caption: 'Variable unset: default sizes' },
} satisfies Meta<typeof Controls>;

export default meta;
type Story = StoryObj<typeof meta>;

function getControls(canvasElement: HTMLElement): readonly HTMLElement[] {
	const canvas = within(canvasElement);
	return [
		canvas.getByRole('button', { name: 'Save' }),
		canvas.getByRole('button', { name: 'Close' }),
		canvas.getByRole('textbox', { name: 'Name' }),
		canvas.getByRole('combobox', { name: 'Choice' }),
		canvas.getByRole('tab', { name: 'One' }),
	];
}

export const Unset: Story = {};

export const UnsetKeepsDefaultSizes: Story = {
	...Unset,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const heights = getControls(canvasElement).map(
			(control) => control.getBoundingClientRect().height
		);
		await expect(Math.max(...heights)).toBeLessThan(TOUCH_TARGET_PX);
	},
};

export const SetOnAWrapper: Story = {
	args: { caption: '--ms-control-min-height: 2.75rem on the wrapper' },
	decorators: [
		(Story) => (
			<div className="[--ms-control-min-height:2.75rem]">
				<Story />
			</div>
		),
	],
};

export const SetOnAWrapperGrowsEveryControl: Story = {
	...SetOnAWrapper,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const heights = getControls(canvasElement).map(
			(control) => control.getBoundingClientRect().height
		);
		await expect(Math.min(...heights)).toBeGreaterThanOrEqual(TOUCH_TARGET_PX);
		const iconButton = within(canvasElement).getByRole('button', {
			name: 'Close',
		});
		await expect(
			iconButton.getBoundingClientRect().width
		).toBeGreaterThanOrEqual(TOUCH_TARGET_PX);
	},
};
