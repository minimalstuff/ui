import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { AppBar } from '#components/app_bar/app_bar';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { setViewport } from '#storybook/browser_page';

const meta = {
	title: 'Components/AppBar',
	component: AppBar,
	parameters: {
		layout: 'fullscreen',
	},
	tags: ['autodocs'],
	argTypes: {
		start: { control: false, description: 'Content on the left' },
		title: { control: false, description: 'Centered content' },
		end: { control: false, description: 'Content on the right' },
		startClassName: {
			control: 'text',
			description: 'Class for the start slot',
		},
		titleClassName: {
			control: 'text',
			description: 'Class for the title slot',
		},
		endClassName: { control: 'text', description: 'Class for the end slot' },
		size: {
			control: 'select',
			options: ['sm', 'md'],
			description: 'Height of the bar: `md` holds 32px controls',
		},
		stackBelow: {
			control: 'select',
			options: ['md', 'lg', 'xl', 'never'],
			description:
				'Below this breakpoint the title goes on its own row under start and end',
		},
		unstyled: {
			control: 'boolean',
			description: 'Strip all built-in styling',
		},
	},
	args: {
		start: (
			<a href="/" className="font-medium hover:underline">
				Home
			</a>
		),
		title: 'Dashboard',
		end: <ThemeToggle size="sm" />,
	},
} satisfies Meta<typeof AppBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const BannerShowsTheHomeLink: Story = {
	...Default,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.getByRole('banner')).toBeInTheDocument();
		await expect(canvas.getByRole('link', { name: 'Home' })).toBeVisible();
	},
};

export const TitleOnly: Story = {
	args: { start: undefined, end: undefined },
};

export const Unstyled: Story = {
	args: {
		unstyled: true,
		className:
			'grid grid-cols-[1fr_auto_1fr] items-center border-b border-dashed border-gray-400 p-2',
	},
};

const NARROW_VIEWPORT = { width: 600, height: 800 };
const WIDE_VIEWPORT = { width: 1000, height: 800 };
const MEDIUM_BAR_MIN_HEIGHT_PX = 48;
const MEDIUM_BAR_MAX_HEIGHT_PX = 56;

async function withViewport(
	viewport: { width: number; height: number },
	run: () => Promise<void>
): Promise<void> {
	const previousWidth = window.innerWidth;
	const previousHeight = window.innerHeight;
	await setViewport(viewport.width, viewport.height);
	try {
		await run();
	} finally {
		await setViewport(previousWidth, previousHeight);
	}
}

/** `md` is a taller bar, for 32px controls such as a default-size `IconButton`. */
export const Medium: Story = {
	args: { size: 'md', end: <ThemeToggle size="md" /> },
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const bar = within(canvasElement).getByRole('banner');
		const { height } = bar.getBoundingClientRect();
		await expect(height).toBeGreaterThanOrEqual(MEDIUM_BAR_MIN_HEIGHT_PX);
		await expect(height).toBeLessThanOrEqual(MEDIUM_BAR_MAX_HEIGHT_PX);
		await expect(bar.scrollHeight).toBeLessThanOrEqual(Math.ceil(height) + 1);
	},
};

/** Below `md` (768px) the title sits on its own row under start and end; from `md` up it is centred between them. */
export const StackedBelowMd: Story = {
	args: { stackBelow: 'md', size: 'md' },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await withViewport(NARROW_VIEWPORT, async () => {
			const start = canvas.getByRole('link', { name: 'Home' });
			const title = canvas.getByText('Dashboard');
			await expect(title.getBoundingClientRect().top).toBeGreaterThanOrEqual(
				start.getBoundingClientRect().bottom
			);
			await expect(title.getBoundingClientRect().width).toBeGreaterThan(
				NARROW_VIEWPORT.width / 2
			);
		});
		await withViewport(WIDE_VIEWPORT, async () => {
			const start = canvas.getByRole('link', { name: 'Home' });
			const title = canvas.getByText('Dashboard');
			await expect(title.getBoundingClientRect().top).toBeLessThan(
				start.getBoundingClientRect().bottom
			);
		});
	},
};
