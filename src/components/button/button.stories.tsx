import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { buttonClassName } from '#components/button/button_class_name';
import { resolveColorToken } from '#storybook/play_helpers';

const meta = {
	title: 'Components/Button',
	component: Button,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		variant: {
			control: 'select',
			options: ['solid', 'outline', 'ghost', 'subtle'],
			description: 'Visual shape of the button.',
		},
		unstyled: {
			control: 'boolean',
			description:
				'Strips all built-in styling. Mutually exclusive with variant/color/radius.',
		},
		color: {
			control: 'select',
			options: ['primary', 'neutral', 'danger', 'success', 'warning', 'info'],
			description: 'Color intent of the button',
		},
		size: {
			control: 'select',
			options: ['xs', 'sm', 'md', 'lg'],
			description: 'Button size',
		},
		radius: {
			control: 'select',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
			description: 'Border radius',
		},
		children: {
			control: 'text',
			description: 'Button label or content',
		},
		fullWidth: {
			control: 'boolean',
			description: 'Stretch button to full container width',
		},
		pressed: {
			control: 'boolean',
			description:
				'Toggle state: sets aria-pressed and a pressed look. Leave undefined for a regular button',
		},
		loading: {
			control: 'boolean',
			description:
				'Show spinner and block activation while keeping focus (aria-disabled)',
		},
		disabled: {
			control: 'boolean',
			description: 'Disable the button',
		},
		disabledReason: {
			control: 'text',
			description:
				'Keeps the button focusable but inert, and shows why below it',
		},
		startIcon: {
			control: 'text',
			description: 'Icon class rendered before the label (e.g. i-mdi-plus)',
		},
		endIcon: {
			control: 'text',
			description:
				'Icon class rendered after the label (e.g. i-mdi-arrow-right)',
		},
	},
	args: {
		children: 'Button',
	},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {},
};

export const States: Story = {
	render: function Render() {
		const [loading, setLoading] = useState(false);
		useEffect(() => {
			if (!loading) return;
			const id = setTimeout(() => setLoading(false), 2000);
			return () => clearTimeout(id);
		}, [loading]);

		return (
			<div className="flex flex-col gap-4">
				<div className="flex flex-wrap items-center gap-3">
					<Button>Default</Button>
					<Button loading={loading} onClick={() => setLoading(true)}>
						{loading ? 'Submitting…' : 'Loading'}
					</Button>
					<Button disabled>Disabled</Button>
				</div>
				<div style={{ width: 320 }}>
					<Button fullWidth>Full width</Button>
				</div>
			</div>
		);
	},
	args: {
		children: '',
	},
};

export const WithIcons: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-3">
			<Button startIcon="i-mdi-plus">New item</Button>
			<Button endIcon="i-mdi-arrow-right" variant="outline" color="neutral">
				Continue
			</Button>
			<Button startIcon="i-mdi-trash-can" color="danger">
				Delete
			</Button>
			<Button startIcon="i-mdi-plus" loading>
				New item
			</Button>
		</div>
	),
	args: {
		children: '',
	},
};

export const VariantHierarchy: Story = {
	render: () => (
		<div className="flex flex-col items-start gap-6">
			<div
				role="group"
				aria-label="Primary and secondary"
				className="flex gap-2"
			>
				<Button variant="subtle" color="neutral">
					Cancel
				</Button>
				<Button>Save</Button>
			</div>
			<div role="group" aria-label="Toggles" className="flex gap-2">
				<Button variant="outline" color="neutral" pressed>
					Bold
				</Button>
				<Button variant="outline" color="neutral" pressed={false}>
					Italic
				</Button>
			</div>
			<div role="toolbar" aria-label="Row actions" className="flex gap-1">
				<Button variant="ghost" color="neutral" size="sm">
					Edit
				</Button>
				<Button variant="ghost" color="neutral" size="sm">
					Duplicate
				</Button>
			</div>
		</div>
	),
	args: {
		children: '',
	},
};

export const VariantColorMatrix: Story = {
	render: () => (
		<div className="flex flex-col gap-3">
			{(['solid', 'outline', 'ghost', 'subtle'] as const).map((variant) => (
				<div key={variant} className="flex flex-wrap items-center gap-3">
					{(
						[
							'primary',
							'neutral',
							'danger',
							'success',
							'warning',
							'info',
						] as const
					).map((color) => (
						<Button key={color} variant={variant} color={color} size="sm">
							{variant} / {color}
						</Button>
					))}
				</div>
			))}
		</div>
	),
	args: {
		children: '',
	},
};

export const AllSizes: Story = {
	render: (args) => (
		<div className="flex flex-wrap items-center gap-3">
			{(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
				<Button key={size} {...args} size={size}>
					{size}
				</Button>
			))}
		</div>
	),
	args: {
		children: '',
	},
};

export const RadiusMatrix: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-3">
			{(['none', 'sm', 'md', 'lg', 'xl', 'full'] as const).map((radius) => (
				<Button key={radius} radius={radius}>
					{radius}
				</Button>
			))}
		</div>
	),
	args: {
		children: '',
	},
};

export const Unstyled: Story = {
	render: () => (
		<Button
			unstyled
			className="bg-fuchsia-600 text-white px-4 py-2 rounded-full hover:bg-fuchsia-700"
		>
			Bring your own styles
		</Button>
	),
	args: {
		children: '',
	},
};

export const ToggleGroup: Story = {
	render: function Render() {
		const [activeFormats, setActiveFormats] = useState<readonly string[]>([
			'bold',
		]);
		const toggleFormat = (format: string) =>
			setActiveFormats((current) =>
				current.includes(format)
					? current.filter((activeFormat) => activeFormat !== format)
					: [...current, format]
			);

		return (
			<div role="group" aria-label="Text format" className="flex gap-2">
				{(['bold', 'italic', 'underline'] as const).map((format) => (
					<Button
						key={format}
						variant="outline"
						color="neutral"
						pressed={activeFormats.includes(format)}
						onClick={() => toggleFormat(format)}
					>
						{format}
					</Button>
				))}
			</div>
		);
	},
	args: {
		children: '',
	},
};

export const PressedMatrix: Story = {
	render: () => (
		<div className="flex flex-col gap-3">
			{(['solid', 'outline', 'ghost', 'subtle'] as const).map((variant) => (
				<div key={variant} className="flex flex-wrap items-center gap-3">
					{(
						[
							'primary',
							'neutral',
							'danger',
							'success',
							'warning',
							'info',
						] as const
					).map((color) => (
						<Button key={color} variant={variant} color={color} pressed>
							{variant} {color}
						</Button>
					))}
				</div>
			))}
		</div>
	),
	args: {
		children: '',
	},
};

export const PressedNeutralKeepsItsFill: Story = {
	args: {
		children: 'Pressed neutral',
		color: 'neutral',
		pressed: true,
	},
	play: async ({ canvasElement }) => {
		const button = within(canvasElement).getByRole('button', {
			pressed: true,
		});
		const expectedFill = resolveColorToken('neutral-active', canvasElement);

		await expect(getComputedStyle(button).backgroundColor).toBe(expectedFill);
		await expect(getComputedStyle(button).color).toBe(
			resolveColorToken('on-neutral-active', canvasElement)
		);

		await userEvent.hover(button);

		await expect(getComputedStyle(button).backgroundColor).toBe(expectedFill);
	},
};

export const StyledLink: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-3">
			<a href="#docs" className={buttonClassName()}>
				Read the docs
			</a>
			<a
				href="#docs"
				className={buttonClassName({ variant: 'outline', color: 'neutral' })}
			>
				Outline link
			</a>
		</div>
	),
	args: {
		children: '',
	},
};

export const DisabledWithReason: Story = {
	render: () => (
		<div className="flex flex-col gap-6">
			<Button disabledReason="Fill in the host before saving">Save</Button>
			<Button loading disabledReason="Saving, please wait">
				Save
			</Button>
		</div>
	),
	args: {
		children: '',
	},
};
