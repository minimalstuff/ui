import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { CheckboxOptions } from '#components/checkbox_options/checkbox_options';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { RadioOptions } from '#components/radio_options/radio_options';
import { Switch } from '#components/switch/switch';
import { Tooltip } from '#components/tooltip/tooltip';
import { expectFocusOn } from '#storybook/play_helpers';

const meta = {
	title: 'Components/RadioOptions',
	component: RadioOptions,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		orientation: {
			control: 'radio',
			options: ['vertical', 'horizontal'],
			description: 'Layout direction',
		},
		label: {
			control: 'text',
			description: 'Group label rendered in the legend',
		},
		error: {
			control: 'text',
			description: 'Error message below the group',
		},
		disabled: {
			control: 'boolean',
			description: 'Disable all options',
		},
		required: {
			control: 'boolean',
			description: 'Mark group as required',
		},
		radius: {
			control: 'select',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
			description: 'Border radius of the option cards',
		},
		unstyled: {
			control: 'boolean',
			description: 'Strip built-in border/background styling from option cards',
		},
	},
} satisfies Meta<typeof RadioOptions>;

export default meta;
type Story = StoryObj<typeof meta>;

const narrow: Story['decorators'] = [
	(Story) => (
		<div style={{ width: 360 }}>
			<Story />
		</div>
	),
];

const wide: Story['decorators'] = [
	(Story) => (
		<div style={{ width: 560 }}>
			<Story />
		</div>
	),
];

export const StringOptions: Story = {
	decorators: narrow,
	args: {
		label: 'Pick a fruit',
		options: ['Apple', 'Banana', 'Cherry'],
	},
};

export const TabFocusesTheFirstOptionWithARing: Story = {
	...StringOptions,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const firstOption = canvas.getByRole('radio', { name: 'Apple' });

		await step(
			'Tab focuses the first option card and shows the focus ring',
			async () => {
				await userEvent.tab();
				await expectFocusOn(firstOption);
				const ring = firstOption.closest('label');
				if (!ring) throw new Error('expected a focus-ring wrapper label');
				await expect(getComputedStyle(ring).boxShadow).not.toBe('none');
			}
		);
	},
};

export const WithDescriptions: Story = {
	decorators: narrow,
	args: {
		label: 'Subscription plan',
		options: [
			{
				value: 'free',
				label: 'Free',
				description: 'Up to 3 projects, community support',
			},
			{
				value: 'pro',
				label: 'Pro',
				description: 'Unlimited projects, priority support',
			},
			{
				value: 'enterprise',
				label: 'Enterprise',
				description: 'Custom limits, dedicated account manager',
			},
		],
	},
};

export const WithLanguages: Story = {
	decorators: narrow,
	args: {
		label: 'Language',
		options: [
			{ value: 'en', label: 'English', lang: 'en' },
			{ value: 'fr', label: 'Français', lang: 'fr' },
		],
	},
};

export const WithIcons: Story = {
	decorators: narrow,
	args: {
		label: 'Notification preference',
		options: [
			{
				value: 'email',
				label: 'Email',
				description: 'Receive updates in your inbox',
				icon: 'i-mdi-email-outline',
			},
			{
				value: 'push',
				label: 'Push',
				description: 'Instant browser notifications',
				icon: 'i-mdi-bell-outline',
			},
			{
				value: 'none',
				label: 'None',
				description: 'No notifications',
				icon: 'i-mdi-bell-off-outline',
			},
		],
	},
};

export const HorizontalWithDescriptions: Story = {
	decorators: wide,
	args: {
		label: 'Subscription plan',
		orientation: 'horizontal',
		options: [
			{
				value: 'free',
				label: 'Free',
				description: 'Up to 3 projects',
				icon: 'i-mdi-sprout-outline',
			},
			{
				value: 'pro',
				label: 'Pro',
				description: 'Unlimited projects',
				icon: 'i-mdi-lightning-bolt',
			},
			{
				value: 'enterprise',
				label: 'Enterprise',
				description: 'Custom limits',
				icon: 'i-mdi-domain',
			},
		],
	},
};

export const Horizontal: Story = {
	decorators: narrow,
	args: {
		label: 'Size',
		orientation: 'horizontal',
		options: [
			{ value: 'sm', label: 'Small' },
			{ value: 'md', label: 'Medium' },
			{ value: 'lg', label: 'Large' },
		],
	},
};

export const HorizontalWithIcons: Story = {
	decorators: narrow,
	args: {
		label: 'Theme',
		orientation: 'horizontal',
		options: [
			{ value: 'light', label: 'Light', icon: 'i-mdi-weather-sunny' },
			{ value: 'dark', label: 'Dark', icon: 'i-mdi-weather-night' },
			{ value: 'system', label: 'System', icon: 'i-mdi-laptop' },
		],
	},
};

export const WithDefault: Story = {
	decorators: narrow,
	args: {
		label: 'Priority',
		defaultValue: 'medium',
		options: [
			{ value: 'low', label: 'Low' },
			{ value: 'medium', label: 'Medium' },
			{ value: 'high', label: 'High' },
		],
	},
};

export const WithError: Story = {
	decorators: narrow,
	args: {
		label: 'Payment method',
		error: 'Please select a payment method',
		options: [
			{
				value: 'card',
				label: 'Credit card',
				icon: 'i-mdi-credit-card-outline',
			},
			{ value: 'paypal', label: 'PayPal', icon: 'i-mdi-paypal' },
			{ value: 'bank', label: 'Bank transfer', icon: 'i-mdi-bank-outline' },
		],
	},
};

export const Disabled: Story = {
	decorators: narrow,
	args: {
		label: 'Region',
		disabled: true,
		defaultValue: 'eu',
		options: [
			{ value: 'us', label: 'United States' },
			{ value: 'eu', label: 'Europe' },
			{ value: 'ap', label: 'Asia Pacific' },
		],
	},
};

export const PartiallyDisabled: Story = {
	decorators: narrow,
	args: {
		label: 'Plan',
		options: [
			{ value: 'free', label: 'Free', description: 'Always free' },
			{
				value: 'pro',
				label: 'Pro',
				description: 'Currently unavailable',
				disabled: true,
			},
			{
				value: 'enterprise',
				label: 'Enterprise',
				description: 'Contact sales',
			},
		],
	},
};

export const Required: Story = {
	decorators: narrow,
	args: {
		label: 'Consent',
		required: true,
		options: [
			{ value: 'yes', label: 'I agree to the terms of service' },
			{ value: 'no', label: 'I do not agree' },
		],
	},
};

export const Controlled: Story = {
	decorators: narrow,
	args: {
		options: [
			{ value: 'a', label: 'Option A' },
			{ value: 'b', label: 'Option B' },
			{ value: 'c', label: 'Option C' },
		],
	},
	render: function Render(args) {
		const [val, setVal] = useState('b');
		return (
			<div className="flex flex-col gap-4">
				<RadioOptions
					{...args}
					label="Controlled group"
					value={val}
					onChange={setVal}
				/>
				<p className="text-sm text-gray-500 dark:text-gray-400">
					Selected: {val}
				</p>
			</div>
		);
	},
};

const SCROLL_PANEL_HEIGHT_PX = 240;
const SCROLL_PANEL_TOP_OFFSET_PX = 40;
const SCROLL_PANEL_LEADING_CONTENT_PX = 600;

/** Form and overlay components inside a fixed-height scrolling panel: focusing or interacting with them must never scroll anything but the panel itself. */
export const InsideScrollingPanel: Story = {
	tags: ['!dev', '!autodocs'],
	args: { options: [] },
	render: () => (
		<div
			data-testid="outer-scroller"
			style={{
				position: 'relative',
				width: 360,
				height: 480,
				overflowY: 'auto',
			}}
		>
			<div style={{ height: SCROLL_PANEL_TOP_OFFSET_PX }} />
			<div
				data-testid="panel"
				style={{
					height: SCROLL_PANEL_HEIGHT_PX,
					overflowY: 'auto',
					display: 'flex',
					flexDirection: 'column',
					gap: 16,
				}}
			>
				<div
					style={{ height: SCROLL_PANEL_LEADING_CONTENT_PX, flexShrink: 0 }}
				/>
				<RadioOptions label="Plan" options={['Free', 'Pro', 'Team']} />
				<CheckboxOptions label="Extras" options={['Backups', 'Alerts']} />
				<Switch label="Notifications" />
				<div style={{ display: 'flex', gap: 8 }}>
					<Tooltip content="Helpful hint">
						<Button>Hint</Button>
					</Tooltip>
					<Menu trigger={<Button>Actions</Button>}>
						<MenuItem onClick={() => undefined}>Rename</MenuItem>
					</Menu>
				</div>
			</div>
			<div style={{ height: 400 }} />
		</div>
	),
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const outerScroller = canvas.getByTestId('outer-scroller');
		const panel = canvas.getByTestId('panel');

		await step(
			'clicking options keeps the outer container where it is',
			async () => {
				panel.scrollTop = SCROLL_PANEL_LEADING_CONTENT_PX;
				await userEvent.click(canvas.getByRole('radio', { name: 'Pro' }));
				await userEvent.click(canvas.getByRole('checkbox', { name: 'Alerts' }));
				await expect(outerScroller.scrollTop).toBe(0);
			}
		);

		await step(
			'the trigger wrappers add no space under the button',
			async () => {
				const button = canvas.getByRole('button', { name: 'Actions' });
				const wrapper = button.parentElement;
				if (!wrapper) throw new Error('expected a trigger wrapper');
				await expect(wrapper.getBoundingClientRect().height).toBe(
					button.getBoundingClientRect().height
				);
			}
		);
	},
};
