import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';

import { Badge } from '#components/badge/badge';
import { Button } from '#components/button/button';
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
			description:
				'Strips the layout, the text size and the icon size: size the icon with `iconClassName`',
		},
		className: {
			control: false,
			description: 'Class on the root. See the Custom Classes story.',
		},
		iconClassName: {
			control: false,
			description: 'Class on the icon. See the Custom Classes story.',
		},
		labelClassName: {
			control: false,
			description: 'Class on the visible label. See the Custom Classes story.',
		},
	},
	args: {
		size: 'md',
		shape: 'dots',
		decorative: false,
		unstyled: false,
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

/**
 * Every option is in the Controls panel. Under reduced motion (motion toolbar)
 * the dots become a still icon and the ring pulses in place.
 */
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
	render: ({ shape, unstyled }) => (
		<div className="flex items-center gap-6">
			{(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
				<Spinner
					key={size}
					size={size}
					shape={shape}
					unstyled={unstyled}
					label={size}
				/>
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

/** Inside a button, a link or a badge the ring takes the text colour, so it stays visible on a filled one. */
export const RingOnFilledSurfaces: Story = {
	args: { shape: 'ring', size: 'xs' },
	render: ({ shape, size, unstyled }) => {
		const spinner = (
			<Spinner decorative shape={shape} size={size} unstyled={unstyled} />
		);
		return (
			<div className="flex items-center gap-4">
				<Button>
					{spinner}
					Saving
				</Button>
				<a className="flex items-center gap-2" href="#status">
					{spinner}
					Status
				</a>
				<Badge variant="solid">{spinner}</Badge>
			</div>
		);
	},
};

/** Next to a text that already says what is going on: hidden from screen readers. */
export const Decorative: Story = {
	args: { shape: 'ring', size: 'xs' },
	render: ({ shape, size, unstyled }) => (
		<span className="flex items-center gap-2">
			<Spinner decorative shape={shape} size={size} unstyled={unstyled} />
			Starting
		</span>
	),
};

/** Every class prop: the root, the icon and the visible label. */
export const CustomClasses: Story = {
	args: {
		label: 'Saving changes',
		className: 'rounded-md bg-blue-100 px-3 py-2 dark:bg-blue-900',
		iconClassName: 'text-blue-700 dark:text-blue-300',
		labelClassName: 'font-semibold',
	},
};
