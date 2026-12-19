import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { expect } from 'storybook/test';

import { Badge } from '#components/badge/badge';

const meta = {
	title: 'Components/Badge',
	component: Badge,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		color: {
			control: 'select',
			options: ['primary', 'neutral', 'success', 'danger', 'warning', 'info'],
		},
		variant: {
			control: 'select',
			options: ['solid', 'outline', 'subtle'],
		},
		size: {
			control: 'select',
			options: ['xs', 'sm', 'md', 'lg'],
		},
		shape: {
			control: 'select',
			options: ['label', 'count'],
		},
		radius: {
			control: 'select',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		children: {
			control: 'text',
		},
		unstyled: {
			control: 'boolean',
			description: 'Strips the look and keeps `inline-flex items-center`',
		},
	},
	args: {
		children: 'Badge',
	},
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllColors: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-2">
			<Badge color="primary">Primary</Badge>
			<Badge color="neutral">Neutral</Badge>
			<Badge color="success">Success</Badge>
			<Badge color="danger">Danger</Badge>
			<Badge color="warning">Warning</Badge>
			<Badge color="info">Info</Badge>
		</div>
	),
};

export const AllVariants: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-2">
			<Badge color="danger" variant="solid">
				Solid
			</Badge>
			<Badge color="danger" variant="outline">
				Outline
			</Badge>
			<Badge color="danger" variant="subtle">
				Subtle
			</Badge>
		</div>
	),
};

export const AllSizes: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-2">
			<Badge size="xs">xs</Badge>
			<Badge size="sm">sm</Badge>
			<Badge size="md">md</Badge>
			<Badge size="lg">lg</Badge>
		</div>
	),
};

const COUNT_SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const COUNT_HEIGHTS_PX = [16, 20, 24, 28];

export const Counts: Story = {
	render: () => (
		<div className="flex flex-col gap-2">
			{COUNT_SIZES.map((size) => (
				<div key={size} className="flex items-center gap-2">
					{[3, 12, 128].map((count) => (
						<Badge key={count} shape="count" size={size} color="neutral">
							{count}
						</Badge>
					))}
				</div>
			))}
		</div>
	),
};

export const OneDigitCountIsAsWideAsItIsTall: Story = {
	...Counts,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvas }) => {
		const sizes = canvas
			.getAllByText('3')
			.map((badge) => badge.getBoundingClientRect());
		await expect(sizes.map(({ height }) => height)).toEqual(COUNT_HEIGHTS_PX);
		const widthsOfRoundSizes = sizes
			.filter((_, index) => COUNT_SIZES[index] !== 'sm')
			.map(({ width }) => width);
		await expect(widthsOfRoundSizes).toEqual([16, 24, 28]);
	},
};

const CUSTOM_LOOK = [
	'rgb(109, 40, 217)',
	'rgb(255, 255, 255)',
	'rgb(76, 29, 149)',
];

const CUSTOM_TONE = {
	'--ms-badge-bg': 'rgb(109, 40, 217)',
	'--ms-badge-color': 'rgb(255, 255, 255)',
	'--ms-badge-border-color': 'rgb(76, 29, 149)',
} as CSSProperties;

export const CustomTone: Story = {
	render: () => (
		<div className="flex items-center gap-2">
			<Badge style={CUSTOM_TONE}>Suggested</Badge>
			<Badge style={CUSTOM_TONE} shape="count" variant="solid" color="danger">
				4
			</Badge>
		</div>
	),
};

export const HooksWinOverColorAndVariant: Story = {
	...CustomTone,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvas }) => {
		const looks = ['Suggested', '4'].map((text) => {
			const style = getComputedStyle(canvas.getByText(text));
			return [style.backgroundColor, style.color, style.borderTopColor];
		});
		await expect(looks).toEqual([CUSTOM_LOOK, CUSTOM_LOOK]);
	},
};

export const Unstyled: Story = {
	args: {
		unstyled: true,
		className:
			'gap-1 rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-800',
		children: 'Custom badge',
	},
};

export const UnstyledBadgeKeepsOnlyLayoutClasses: Story = {
	...Unstyled,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvas }) => {
		const badge = canvas.getByText('Custom badge');
		await expect(badge).toHaveClass('ms-inline-flex', 'ms-items-center');
		await expect(badge).not.toHaveClass('ms-border');
	},
};
