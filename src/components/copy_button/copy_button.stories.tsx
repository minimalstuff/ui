import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '#components/button/button';
import { CopyButton } from '#components/copy_button/copy_button';

const meta = {
	title: 'Components/CopyButton',
	component: CopyButton,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		value: {
			control: 'text',
			description: 'The string copied to the clipboard',
		},
		label: {
			control: 'text',
			description:
				'Accessible name of the default icon button (when children is omitted)',
		},
		variant: {
			control: 'select',
			options: ['solid', 'outline', 'ghost', 'subtle'],
			description: 'Look of the default icon button',
		},
		color: {
			control: 'select',
			options: ['primary', 'neutral', 'danger', 'success', 'warning', 'info'],
			description: 'Color of the default icon button',
		},
		size: {
			control: 'select',
			options: ['xs', 'sm', 'md', 'lg'],
			description: 'Size of the default icon button',
		},
		radius: {
			control: 'select',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
			description: 'Corners of the default icon button',
		},
		unstyled: {
			control: 'boolean',
			description: 'Strips the look of the default icon button',
		},
	},
	args: {
		value: 'npm install @minimalstuff/ui',
	},
} satisfies Meta<typeof CopyButton>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The default icon button: every look option of the Controls panel applies to it. */
export const Default: Story = {};

export const CustomLabel: Story = {
	args: { label: 'Copy install command' },
};

/** A render prop draws the control: the look options are then yours to apply. */
export const CustomControl: Story = {
	args: {
		children: ({ copied, copy }) => (
			<Button
				variant={copied ? 'outline' : 'solid'}
				color={copied ? 'success' : 'primary'}
				onClick={() => void copy()}
			>
				{copied ? 'Copied' : 'Copy'}
			</Button>
		),
	},
};
