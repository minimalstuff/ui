import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { Switch } from '#components/switch/switch';
import { resolveColorToken } from '#storybook/play_helpers';

const meta = {
	title: 'Components/Switch',
	component: Switch,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		label: {
			control: 'text',
			description: 'Label next to the switch',
		},
		description: {
			control: 'text',
			description: 'Helper text below the label',
		},
		error: {
			control: 'text',
			description: 'Error message below the switch',
		},
		disabled: {
			control: 'boolean',
			description: 'Disable the switch',
		},
		unstyled: {
			control: 'boolean',
			description: 'Strip built-in track/thumb styling from the switch',
		},
		fullWidth: {
			control: 'boolean',
			description: 'Stretch the wrapper to the full width of its container',
		},
	},
	decorators: [
		(Story) => (
			<div style={{ width: 320 }}>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		'aria-label': 'Enable notifications',
	},
};

export const WithLabel: Story = {
	args: {
		label: 'Enable notifications',
	},
};

export const WithDescription: Story = {
	args: {
		label: 'Enable dark mode',
		description: 'Use system preference or toggle manually.',
	},
};

export const On: Story = {
	args: {
		label: 'Dark mode',
		defaultChecked: true,
	},
};

export const WithError: Story = {
	args: {
		label: 'Enable feature',
		error: 'This option is required',
	},
};

export const WithErrorFocused: Story = {
	args: {
		label: 'Enable feature',
		error: 'This option is required',
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const track = canvas.getByRole('switch').parentElement;
		if (!track) throw new Error('The switch has no track.');

		await expect(getComputedStyle(track).boxShadow).toContain(
			resolveColorToken('focus-invalid', canvasElement)
		);

		await userEvent.tab();

		const focusedShadow = getComputedStyle(track).boxShadow;
		await expect(focusedShadow).toContain(
			resolveColorToken('focus', canvasElement)
		);
		await expect(focusedShadow).not.toContain(
			resolveColorToken('focus-invalid', canvasElement)
		);
	},
};

export const Disabled: Story = {
	args: {
		label: 'Disabled option',
		disabled: true,
	},
};

export const DisabledOn: Story = {
	args: {
		label: 'Disabled and on',
		disabled: true,
		defaultChecked: true,
	},
};

export const Required: Story = {
	args: {
		label: 'I accept the terms',
		required: true,
	},
};

export const RequiredWithError: Story = {
	args: {
		label: 'I accept the terms',
		required: true,
		error: 'You must enable this to continue',
	},
};

export const Controlled: Story = {
	args: {
		label: 'Controlled switch',
		checked: true,
	},
};

export const Unstyled: Story = {
	args: {
		label: 'Unstyled switch',
		unstyled: true,
		className: 'bg-purple-200',
	},
};

export const Unlabelled: Story = {
	args: {
		'aria-label': 'Enable notifications',
	},
};

export const UnlabelledInputCoversTheTrack: Story = {
	...Unlabelled,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const toggle = canvas.getByRole('switch', {
			name: 'Enable notifications',
		});
		const track = toggle.parentElement;
		if (!track) throw new Error('expected the track element');

		const { left, top, width, height } = track.getBoundingClientRect();
		const hit = document.elementFromPoint(left + width / 2, top + height / 2);
		await expect(hit).toBe(toggle);
		await userEvent.click(toggle);
		await expect(toggle).toBeChecked();
	},
};
