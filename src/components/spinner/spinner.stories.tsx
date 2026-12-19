import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';

import { Spinner } from '#components/spinner/spinner';
import { DISABLE_MOTION_STYLE_ID } from '#storybook/style_snapshot/disable_motion_style_id.ts';

const meta = {
	title: 'Components/Spinner',
	component: Spinner,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		size: {
			control: 'select',
			options: ['xs', 'sm', 'md', 'lg'],
			description: 'Icon and text size',
		},
		label: {
			control: 'text',
			description:
				'Visible text. Without it, the loading label is announced to screen readers only',
		},
		shape: {
			control: 'inline-radio',
			options: ['dots', 'ring'],
			description: 'Animated dots, or a spinning ring',
		},
		decorative: {
			control: 'boolean',
			description:
				'Hides the spinner from screen readers, next to a text that already states the status',
		},
		unstyled: {
			control: 'boolean',
			description: 'Strip all built-in styling',
		},
	},
	args: {
		size: 'md',
	},
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The test run switches every animation off: lift that while looking at them. */
async function expectRunningAnimation(animationName: string): Promise<void> {
	const disableMotionStyle = document.getElementById(DISABLE_MOTION_STYLE_ID);
	disableMotionStyle?.setAttribute('media', 'not all');
	try {
		await waitFor(async () => {
			const names = document
				.getAnimations()
				.filter((animation) => animation instanceof CSSAnimation)
				.map((animation) => animation.animationName);
			await expect(names).toEqual([animationName]);
		});
	} finally {
		disableMotionStyle?.removeAttribute('media');
	}
}

export const Default: Story = {};

export const AnnouncesLoadingStatus: Story = {
	...Default,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.getByRole('status')).toHaveTextContent('Loading');
	},
};

export const WithLabel: Story = {
	args: { label: 'Saving changes' },
};

export const Sizes: Story = {
	render: () => (
		<div className="flex items-center gap-6">
			{(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
				<Spinner key={size} size={size} label={size} />
			))}
		</div>
	),
};

export const Ring: Story = {
	args: { shape: 'ring' },
};

export const RingSpins: Story = {
	...Ring,
	tags: ['!dev', '!autodocs'],
	globals: { motion: 'full' },
	play: () => expectRunningAnimation('ms-spin'),
};

export const RingPulsesUnderReducedMotion: Story = {
	...Ring,
	tags: ['!dev', '!autodocs'],
	globals: { motion: 'reduced' },
	play: () => expectRunningAnimation('ms-pulse'),
};

export const Decorative: Story = {
	render: () => (
		<span className="flex items-center gap-2">
			<Spinner decorative shape="ring" size="xs" />
			Starting
		</span>
	),
};
