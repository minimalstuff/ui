import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { IconButton } from '#components/icon_button/icon_button';
import {
	expectFocusOn,
	getPortalScope,
	waitForOverlayOpen,
} from '#storybook/play_helpers';

const meta = {
	title: 'Components/IconButton',
	component: IconButton,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		icon: {
			control: 'text',
			description: 'UnoCSS icon class (e.g. i-mdi-close)',
		},
		'aria-label': {
			control: 'text',
			description: 'Accessible label for screen readers',
		},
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
		disabled: {
			control: 'boolean',
			description: 'Disable the button',
		},
		pressed: {
			control: 'boolean',
			description:
				'Toggle state: sets aria-pressed and a pressed look. Leave undefined for a regular button',
		},
		tooltip: {
			control: false,
			description:
				'Wraps the button in a Tooltip: true (aria-label), a position, or { position, content }',
		},
	},
	args: {
		icon: 'i-mdi-close',
		'aria-label': 'Close',
	},
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TabFocusesTheButtonWithAnOutline: Story = {
	...Default,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const button = canvas.getByRole('button', { name: 'Close' });

		await step(
			'Tab focuses the button with a solid, 2px focus-visible outline',
			async () => {
				await userEvent.tab();
				await expectFocusOn(button);
				const style = getComputedStyle(button);
				await expect(style.outlineStyle).toBe('solid');
				await expect(style.outlineWidth).toBe('2px');
			}
		);
	},
};

export const SizeXS: Story = {
	args: {
		size: 'xs',
		'aria-label': 'Extra small',
	},
};

export const SizeSM: Story = {
	args: {
		size: 'sm',
		'aria-label': 'Small',
	},
};

export const SizeMD: Story = {
	args: {
		size: 'md',
		'aria-label': 'Medium',
	},
};

export const SizeLG: Story = {
	args: {
		size: 'lg',
		'aria-label': 'Large',
	},
};

export const Disabled: Story = {
	args: {
		disabled: true,
		'aria-label': 'Disabled',
	},
};

export const WithChildren: Story = {
	args: {
		icon: 'i-mdi-heart',
		'aria-label': 'Like',
		children: ' Like',
	},
};

export const WithTooltip: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-3">
			<IconButton icon="i-mdi-close" aria-label="Close" tooltip />
			<IconButton icon="i-mdi-cog" aria-label="Settings" tooltip="bottom" />
			<IconButton
				icon="i-mdi-delete"
				aria-label="Delete"
				color="danger"
				tooltip={{ position: 'right', content: 'Removes the item permanently' }}
			/>
			<IconButton
				icon="i-mdi-heart"
				aria-label="Like"
				unstyled
				className="p-2 text-fuchsia-600"
				tooltip
			/>
		</div>
	),
};

export const TooltipOpensOnFocusAndClosesOnEscape: Story = {
	...WithTooltip,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);

		await userEvent.tab();
		const close = canvas.getByRole('button', { name: 'Close' });
		await expectFocusOn(close);
		const tooltip = await body.findByRole('tooltip');
		await waitForOverlayOpen(tooltip);
		await expect(tooltip).toHaveTextContent('Close');
		await expect(close).not.toHaveAttribute('aria-describedby');

		await userEvent.keyboard('{Escape}');
		await waitFor(async () => {
			await expect(body.queryByRole('tooltip')).not.toBeInTheDocument();
		});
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
						<IconButton
							key={color}
							variant={variant}
							color={color}
							icon={color === 'danger' ? 'i-mdi-delete' : 'i-mdi-cog'}
							aria-label={`${variant} / ${color}`}
						/>
					))}
				</div>
			))}
		</div>
	),
};

export const AllSizes: Story = {
	render: (args) => (
		<div className="flex flex-wrap items-center gap-3">
			{(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
				<IconButton key={size} {...args} size={size} aria-label={size} />
			))}
		</div>
	),
};

export const RadiusMatrix: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-3">
			{(['none', 'sm', 'md', 'lg', 'xl', 'full'] as const).map((radius) => (
				<IconButton
					key={radius}
					icon="i-mdi-cog"
					radius={radius}
					aria-label={radius}
					variant="outline"
				/>
			))}
		</div>
	),
};

export const Unstyled: Story = {
	args: {
		unstyled: true,
		icon: 'i-mdi-heart',
		'aria-label': 'Unstyled',
		className: 'text-fuchsia-600 hover:text-fuchsia-700 p-2',
	},
};

export const SameHeightAsButton: Story = {
	render: () => (
		<div className="flex flex-col gap-3">
			{(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
				<div key={size} className="flex items-center gap-3">
					<Button size={size} variant="outline" color="neutral">
						{size}
					</Button>
					<IconButton icon="i-mdi-cog" size={size} aria-label={size} />
				</div>
			))}
		</div>
	),
};
