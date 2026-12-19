import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useRef, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { Input } from '#components/input/input';
import {
	SidePanel,
	type SidePanelProps,
} from '#components/side_panel/side_panel';
import { setViewport } from '#storybook/browser_page';
import { expectFocusOn } from '#storybook/play_helpers';
import { withMotionEnabled } from '#storybook/play_tokens';

const DESKTOP_VIEWPORT = { width: 1440, height: 900 };
const DETAIL_PROPERTIES = ['Status', 'Owner', 'Updated'];
const LAPTOP_VIEWPORT = { width: 1024, height: 768 };

type PageProps = Omit<SidePanelProps, 'isOpen' | 'onClose' | 'children'>;

function Composer() {
	return (
		<form className="flex gap-2" onSubmit={(event) => event.preventDefault()}>
			<div className="flex-1">
				<Input aria-label="Note" placeholder="Add a note" />
			</div>
			<Button type="submit">Add</Button>
		</form>
	);
}

function PanelPage(props: Readonly<PageProps>) {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<div className="flex min-h-dvh">
			<main className="min-w-0 flex-1 p-6">
				<h1 className="mb-4 text-lg font-medium">Today</h1>
				<Button onClick={() => setIsOpen(true)} disabled={isOpen}>
					Show details
				</Button>
				<p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
					The page keeps its own scroll and stays usable while the panel is
					open.
				</p>
			</main>
			<SidePanel {...props} isOpen={isOpen} onClose={() => setIsOpen(false)}>
				{Array.from({ length: 30 }, (_, index) => (
					<p key={index} className="mb-3">
						{DETAIL_PROPERTIES[index % DETAIL_PROPERTIES.length]} {index + 1}:
						value of this property.
					</p>
				))}
			</SidePanel>
		</div>
	);
}
PanelPage.displayName = 'SidePanel';

const meta = {
	title: 'Components/SidePanel',
	component: PanelPage,
	parameters: { layout: 'fullscreen' },
	tags: ['autodocs'],
	argTypes: {
		side: { control: 'select', options: ['right', 'left'] },
		size: { control: 'select', options: ['sm', 'md', 'lg'] },
		overlayBelow: { control: 'select', options: ['lg', 'xl', 'never'] },
		radius: {
			control: 'select',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		focusOnOpen: { control: 'boolean' },
		unstyled: { control: 'boolean' },
		title: { control: 'text' },
	},
	args: {
		title: 'Details',
		actions: <span className="text-xs">2 to review</span>,
		footer: <Composer />,
	},
} satisfies Meta<typeof PanelPage>;

export default meta;
type Story = StoryObj<typeof meta>;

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

const OVERLAY_PANEL_CLASS_NAME =
	'!fixed !inset-y-0 !right-0 !z-40 !h-auto !shadow-2xl';

function OpenerDemo() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Show details</Button>
			<SidePanel
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				title="Details"
				focusOnOpen
				panelClassName={OVERLAY_PANEL_CLASS_NAME}
			>
				Status: Active
			</SidePanel>
		</>
	);
}
OpenerDemo.displayName = 'SidePanel';

/** A compact preview that fits a card: the panel is forced over the page instead of into a layout flow. See the other stories for the page layout. */
export const Default: Story = {
	render: () => <OpenerDemo />,
};

export const Inline: Story = {};

export const OverlayBelowBreakpoint: Story = {};

export const OverlayBelowLarge: Story = {
	args: { overlayBelow: 'lg' },
};

export const LeftSide: Story = {
	args: { side: 'left', radius: 'lg' },
	decorators: [
		(Story) => (
			<div className="flex flex-row-reverse">
				<Story />
			</div>
		),
	],
};

export const Dark: Story = {
	globals: { theme: 'dark' },
};

export const NeverOverlay: Story = {
	args: { overlayBelow: 'never' },
};

const NARROW_WIDTH_PX = 300;

/** A search column narrower than the `sm` size: set the hook of the size once, here on the page. */
export const NarrowWidthFromHook: Story = {
	args: {
		size: 'sm',
		overlayBelow: 'never',
		collapseIcon: 'i-mdi-page-layout-sidebar-left',
	},
	decorators: [
		(StoryFragment) => (
			<div
				style={
					{
						'--ms-side-panel-width-sm': `${NARROW_WIDTH_PX}px`,
					} as CSSProperties
				}
			>
				<StoryFragment />
			</div>
		),
	],
	play: async ({ canvasElement }) => {
		const panel = within(canvasElement).getByRole('complementary', {
			name: 'Details',
		});
		await expect(panel.getBoundingClientRect().width).toBe(NARROW_WIDTH_PX);
		await expect(
			within(panel)
				.getByRole('button', { name: 'Collapse panel' })
				.querySelector('.i-mdi-page-layout-sidebar-left')
		).not.toBeNull();
	},
};

export const OpensFixedOverTheCard: Story = {
	...Default,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByRole('button', { name: 'Show details' }));
		const panel = await canvas.findByRole('complementary', { name: 'Details' });
		await expect(getComputedStyle(panel).position).toBe('fixed');
	},
};

export const InlineAtDesktopWidth: Story = {
	...Inline,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		await withViewport(DESKTOP_VIEWPORT, async () => {
			const panel = within(canvasElement).getByRole('complementary', {
				name: 'Details',
			});
			await expect(getComputedStyle(panel).position).toBe('sticky');
			const main = canvasElement.querySelector('main');
			if (!main) throw new Error('expected a main element');
			await expect(main.getBoundingClientRect().right).toBeLessThanOrEqual(
				panel.getBoundingClientRect().left
			);
		});
	},
};

const PANEL_WIDTH_PX = 420;

function getWidthTransition(panel: HTMLElement): Animation | undefined {
	return panel
		.getAnimations()
		.find(
			(animation) =>
				animation instanceof CSSTransition &&
				animation.transitionProperty === 'width'
		);
}

function getHeaderWidth(panel: HTMLElement): number {
	const header = panel.querySelector('[data-ms-slot="side-panel-header"]');
	if (!header) throw new Error('expected a panel header');
	return header.getBoundingClientRect().width;
}

async function expectColumnMoving(
	panel: HTMLElement,
	settledHeaderWidth: number
): Promise<void> {
	await waitFor(() => expect(getWidthTransition(panel)).toBeDefined());
	await expect(getComputedStyle(panel).transitionProperty).toContain('width');
	await expect(getHeaderWidth(panel)).toBe(settledHeaderWidth);
}

async function expectColumnSettled(panel: HTMLElement): Promise<void> {
	await waitFor(() =>
		expect(getComputedStyle(panel).transitionDuration).toBe('0s')
	);
	await expect(panel.getBoundingClientRect().width).toBe(PANEL_WIDTH_PX);
}

async function closeAndReopenInline(canvasElement: HTMLElement): Promise<void> {
	const canvas = within(canvasElement);
	const panel = canvas.getByRole('complementary', { name: 'Details' });
	await expectColumnSettled(panel);
	const settledHeaderWidth = getHeaderWidth(panel);

	await userEvent.click(canvas.getByRole('button', { name: 'Collapse panel' }));
	await expect(panel).toHaveAttribute('inert');
	await expectColumnMoving(panel, settledHeaderWidth);
	await waitFor(() => expect(panel).not.toBeInTheDocument());

	await userEvent.click(canvas.getByRole('button', { name: 'Show details' }));
	const reopened = await canvas.findByRole('complementary', {
		name: 'Details',
	});
	await expectColumnMoving(reopened, settledHeaderWidth);
	await expectColumnSettled(reopened);
	await expect(getHeaderWidth(reopened)).toBe(settledHeaderWidth);
}

export const InlineColumnAnimatesAtDesktopWidth: Story = {
	...Inline,
	globals: { motion: 'full' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(DESKTOP_VIEWPORT, () =>
			withMotionEnabled(() => closeAndReopenInline(canvasElement))
		),
};

export const LeftColumnAnimatesAtDesktopWidth: Story = {
	...LeftSide,
	globals: { motion: 'full' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(DESKTOP_VIEWPORT, () =>
			withMotionEnabled(() => closeAndReopenInline(canvasElement))
		),
};

export const NeverOverlayColumnAnimates: Story = {
	...NeverOverlay,
	globals: { motion: 'full' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(LAPTOP_VIEWPORT, () =>
			withMotionEnabled(() => closeAndReopenInline(canvasElement))
		),
};

export const OverlayStillSlidesOut: Story = {
	...OverlayBelowBreakpoint,
	globals: { motion: 'full' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(LAPTOP_VIEWPORT, () =>
			withMotionEnabled(async () => {
				const canvas = within(canvasElement);
				const panel = canvas.getByRole('complementary', { name: 'Details' });
				await userEvent.click(
					canvas.getByRole('button', { name: 'Collapse panel' })
				);
				await expect(getWidthTransition(panel)).toBeUndefined();
				await expect(getComputedStyle(panel).transitionProperty).toContain(
					'translate'
				);
				await expect(panel.getBoundingClientRect().width).toBe(PANEL_WIDTH_PX);
				await waitFor(() => expect(panel).not.toBeInTheDocument());
			})
		),
};

export const NoColumnAnimationUnderReducedMotion: Story = {
	...Inline,
	globals: { motion: 'reduced' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(DESKTOP_VIEWPORT, () =>
			withMotionEnabled(async () => {
				const canvas = within(canvasElement);
				const panel = canvas.getByRole('complementary', { name: 'Details' });
				await userEvent.click(
					canvas.getByRole('button', { name: 'Collapse panel' })
				);
				await expect(getWidthTransition(panel)).toBeUndefined();
				await waitFor(() => expect(panel).not.toBeInTheDocument());

				await userEvent.click(
					canvas.getByRole('button', { name: 'Show details' })
				);
				const reopened = await canvas.findByRole('complementary', {
					name: 'Details',
				});
				await expect(reopened.getBoundingClientRect().width).toBe(
					PANEL_WIDTH_PX
				);
				await expect(reopened.getAnimations()).toHaveLength(0);
			})
		),
};

export const OverlayBelowBreakpointIsFixed: Story = {
	...OverlayBelowBreakpoint,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		await withViewport(LAPTOP_VIEWPORT, async () => {
			const panel = within(canvasElement).getByRole('complementary', {
				name: 'Details',
			});
			await expect(getComputedStyle(panel).position).toBe('fixed');
			const main = canvasElement.querySelector('main');
			if (!main) throw new Error('expected a main element');
			await expect(main.getBoundingClientRect().width).toBe(
				LAPTOP_VIEWPORT.width
			);
		});
	},
};

export const OverlayBelowLargeStaysInlineAtLaptopWidth: Story = {
	...OverlayBelowLarge,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		await withViewport(LAPTOP_VIEWPORT, async () => {
			const panel = within(canvasElement).getByRole('complementary', {
				name: 'Details',
			});
			await expect(getComputedStyle(panel).position).toBe('sticky');
		});
	},
};

export const NeverOverlayStaysInlineAtLaptopWidth: Story = {
	...NeverOverlay,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		await withViewport(LAPTOP_VIEWPORT, async () => {
			const panel = within(canvasElement).getByRole('complementary', {
				name: 'Details',
			});
			await expect(getComputedStyle(panel).position).toBe('sticky');
		});
	},
};

type OpenerPageProps = Readonly<{ startsOpen: boolean }>;

function OpenerPage({ startsOpen }: OpenerPageProps) {
	const [isOpen, setIsOpen] = useState(startsOpen);
	const openerRef = useRef<HTMLButtonElement>(null);

	return (
		<div className="flex min-h-dvh">
			<main className="min-w-0 flex-1 p-6">
				{!isOpen && (
					<Button ref={openerRef} onClick={() => setIsOpen(true)}>
						Show details
					</Button>
				)}
			</main>
			<SidePanel
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				title="Details"
				focusOnOpen
				returnFocusRef={openerRef}
			>
				Status: Active
			</SidePanel>
		</div>
	);
}
OpenerPage.displayName = 'SidePanel';

async function expectFocusReturnsToOpener(
	canvasElement: HTMLElement,
	closeIt: () => Promise<void>
): Promise<void> {
	const canvas = within(canvasElement);
	await waitFor(() =>
		expect(canvas.getByRole('heading', { name: 'Details' })).toHaveFocus()
	);
	await closeIt();
	const opener = await canvas.findByRole('button', { name: 'Show details' });
	await waitFor(() => expectFocusOn(opener));
}

async function closeWithEscape(): Promise<void> {
	await userEvent.keyboard('{Escape}');
}

async function closeWithCollapseButton(canvasElement: HTMLElement) {
	await userEvent.click(
		within(canvasElement).getByRole('button', { name: 'Collapse panel' })
	);
}

export const KeyboardOpenShowsFocusRingOnHeading: StoryObj<typeof OpenerPage> =
	{
		tags: ['!dev', '!autodocs'],
		render: () => <OpenerPage startsOpen={false} />,
		play: async ({ canvasElement }) => {
			await userEvent.tab();
			await userEvent.keyboard('{Enter}');
			const heading = await within(canvasElement).findByRole('heading', {
				name: 'Details',
			});
			await waitFor(() => expectFocusOn(heading));
			await expect(heading.matches(':focus-visible')).toBe(true);
			await expect(getComputedStyle(heading).outlineStyle).not.toBe('none');
		},
	};

export const EscapeReturnsFocusInline: StoryObj<typeof OpenerPage> = {
	tags: ['!dev', '!autodocs'],
	render: () => <OpenerPage startsOpen />,
	play: async ({ canvasElement }) => {
		await withViewport(DESKTOP_VIEWPORT, () =>
			expectFocusReturnsToOpener(canvasElement, closeWithEscape)
		);
	},
};

export const EscapeReturnsFocusOverlay: StoryObj<typeof OpenerPage> = {
	tags: ['!dev', '!autodocs'],
	render: () => <OpenerPage startsOpen />,
	play: async ({ canvasElement }) => {
		await withViewport(LAPTOP_VIEWPORT, () =>
			expectFocusReturnsToOpener(canvasElement, closeWithEscape)
		);
	},
};

export const CollapseButtonReturnsFocusInline: StoryObj<typeof OpenerPage> = {
	tags: ['!dev', '!autodocs'],
	render: () => <OpenerPage startsOpen />,
	play: async ({ canvasElement }) => {
		await withViewport(DESKTOP_VIEWPORT, () =>
			expectFocusReturnsToOpener(canvasElement, () =>
				closeWithCollapseButton(canvasElement)
			)
		);
	},
};

export const CollapseButtonReturnsFocusOverlay: StoryObj<typeof OpenerPage> = {
	tags: ['!dev', '!autodocs'],
	render: () => <OpenerPage startsOpen />,
	play: async ({ canvasElement }) => {
		await withViewport(LAPTOP_VIEWPORT, () =>
			expectFocusReturnsToOpener(canvasElement, () =>
				closeWithCollapseButton(canvasElement)
			)
		);
	},
};
