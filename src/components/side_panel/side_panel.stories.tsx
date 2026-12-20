import type { Meta, StoryObj } from '@storybook/react-vite';
import clsx from 'clsx';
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
import { withMotionEnabled, withTokens } from '#storybook/play_tokens';

const DESKTOP_VIEWPORT = { width: 1440, height: 900 };
const DETAIL_PROPERTIES = ['Status', 'Owner', 'Updated'];
const LAPTOP_VIEWPORT = { width: 1024, height: 768 };

type PageProps = Omit<
	SidePanelProps,
	| 'isOpen'
	| 'onClose'
	| 'children'
	| 'width'
	| 'onWidthChange'
	| 'actions'
	| 'footer'
> & {
	initiallyOpen?: boolean;
	isResizable?: boolean;
	hasActions?: boolean;
	hasFooter?: boolean;
};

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

/** The open state and the width an app keeps for its panel. */
function usePanelState(initiallyOpen: boolean) {
	const [isOpen, setIsOpen] = useState(initiallyOpen);
	const [shownOpening, setShownOpening] = useState(initiallyOpen);
	const [width, setWidth] = useState<number>();

	if (shownOpening !== initiallyOpen) {
		setShownOpening(initiallyOpen);
		setIsOpen(initiallyOpen);
	}

	return { isOpen, setIsOpen, width, setWidth };
}

function PanelPage({
	initiallyOpen = true,
	isResizable = false,
	hasActions = true,
	hasFooter = true,
	...panelProps
}: Readonly<PageProps>) {
	const { isOpen, setIsOpen, width, setWidth } = usePanelState(initiallyOpen);
	const shownWidth = width === undefined ? 'default' : `${width} px`;

	return (
		<div
			className={clsx(
				'flex min-h-dvh',
				panelProps.side === 'left' && 'flex-row-reverse'
			)}
		>
			<main className="min-w-0 flex-1 p-6">
				<h1 className="mb-4 text-lg font-medium">Today</h1>
				<Button onClick={() => setIsOpen(true)} disabled={isOpen}>
					Show details
				</Button>
				<p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
					The page keeps its own scroll and stays usable while the panel is
					open.
				</p>
				{isResizable && <p className="mt-2 text-sm">Width: {shownWidth}</p>}
			</main>
			<SidePanel
				{...panelProps}
				actions={hasActions && <span className="text-xs">2 to review</span>}
				footer={hasFooter && <Composer />}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				width={width}
				onWidthChange={isResizable ? setWidth : undefined}
			>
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

const USAGE = `const [isOpen, setIsOpen] = useState(false);
const [width, setWidth] = useState<number>();

<div className="flex min-h-dvh">
  <main className="min-w-0 flex-1">...</main>
  <SidePanel
    isOpen={isOpen}
    onClose={() => setIsOpen(false)}
    title="Details"
    actions={<span>2 to review</span>}
    footer={<Composer />}
    width={width}
    onWidthChange={setWidth}
  >
    ...
  </SidePanel>
</div>`;

const classArgType = (description: string) => ({
	control: false as const,
	description: `${description} See the Custom Classes story.`,
	table: { category: 'Classes' },
});

const meta = {
	title: 'Components/SidePanel',
	component: PanelPage,
	parameters: {
		layout: 'fullscreen',
		docs: {
			// A frame per story: a panel over the page is fixed to its viewport.
			story: { inline: false, iframeHeight: '30rem' },
			source: { code: USAGE, language: 'tsx' },
		},
	},
	tags: ['autodocs'],
	argTypes: {
		title: { control: 'text' },
		side: { control: 'inline-radio', options: ['right', 'left'] },
		size: {
			control: 'inline-radio',
			options: ['sm', 'md', 'lg'],
			description: '360px, 420px or 520px (`md` when omitted).',
		},
		overlayBelow: {
			control: 'inline-radio',
			options: ['lg', 'xl', 'never'],
			description:
				'Below this width the panel covers the page instead of taking a column of it (`xl` when omitted).',
		},
		isResizable: {
			name: 'resizable (width + onWidthChange)',
			control: 'boolean',
			description:
				'Passing `onWidthChange` shows a handle on the inner edge from 640px up: drag it, use the arrow keys, click to cycle minimum, default and maximum, double-click to reset.',
		},
		minWidth: {
			control: { type: 'number', min: 200, step: 20 },
			description: 'Smallest width of the handle, in px (280 when omitted).',
		},
		maxWidth: {
			control: { type: 'number', min: 300, step: 20 },
			description: 'Largest width of the handle, in px (720 when omitted).',
		},
		initiallyOpen: {
			name: 'isOpen (starting value)',
			control: 'boolean',
			description:
				'Opening and closing animate the width of the column, or slide the panel over the page. Under reduced motion it changes at once.',
		},
		hasActions: { name: 'actions', control: 'boolean' },
		hasFooter: { name: 'footer', control: 'boolean' },
		focusOnOpen: {
			control: 'boolean',
			description: 'Moves focus into the panel when it opens.',
		},
		collapseIcon: {
			control: 'select',
			options: [
				'i-tabler-layout-sidebar-left-collapse',
				'i-mdi-close',
				'i-mdi-page-layout-sidebar-left',
			],
			description: 'A chevron pointing toward `side` when omitted.',
		},
		collapseLabel: { control: 'text' },
		radius: {
			control: 'select',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		unstyled: { control: 'boolean' },
		className: classArgType('Class on the scrolling body.'),
		panelClassName: classArgType('Class on the `<aside>`.'),
		headerClassName: classArgType('Class on the title row.'),
		footerClassName: classArgType('Class on the footer.'),
		collapseButtonClassName: classArgType('Class on the collapse button.'),
		resizeHandleClassName: classArgType('Class on the resize handle.'),
	},
	args: {
		title: 'Details',
		side: 'right',
		size: 'md',
		overlayBelow: 'xl',
		initiallyOpen: true,
		isResizable: false,
		hasActions: true,
		hasFooter: true,
		focusOnOpen: false,
		minWidth: 280,
		maxWidth: 720,
		unstyled: false,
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

/**
 * Every option is in the Controls panel. Close the panel and open it again to
 * see the column animate.
 */
export const Default: Story = {
	args: { overlayBelow: 'never' },
};

/** The card of the overview page: the panel is forced over the page. */
export const OverviewCard: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: { layout: 'centered' },
	render: () => <OpenerDemo />,
};

/** Drag the inner edge, use the arrow keys, click its grip to cycle the widths, double-click to reset. */
export const Resizable: Story = {
	args: { overlayBelow: 'never', isResizable: true },
};

export const Inline: Story = {
	tags: ['!autodocs'],
};

/** Below `overlayBelow` (`xl`, wider than this frame), the panel covers the page. */
export const OverlayBelowBreakpoint: Story = {};

export const OverlayBelowLarge: Story = {
	args: { overlayBelow: 'lg' },
};

export const LeftSide: Story = {
	args: { side: 'left', radius: 'lg', overlayBelow: 'xl' },
};

export const Dark: Story = {
	args: { overlayBelow: 'never' },
	globals: { theme: 'dark' },
};

export const NeverOverlay: Story = {
	args: { overlayBelow: 'never' },
};

/** Every class prop of the panel. */
export const CustomClasses: Story = {
	args: {
		overlayBelow: 'never',
		isResizable: true,
		panelClassName: 'bg-blue-50 dark:bg-blue-950',
		headerClassName: 'bg-blue-100 dark:bg-blue-900',
		className: 'font-mono',
		footerClassName: 'bg-blue-100 dark:bg-blue-900',
		collapseButtonClassName: 'bg-blue-200 dark:bg-blue-800',
		resizeHandleClassName: 'bg-blue-300 dark:bg-blue-700',
	},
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
	...OverviewCard,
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

/**
 * The panel has entered before it closes: one still sliding in would reverse
 * over the short distance it has covered. The long transition keeps it mounted
 * while a loaded machine reads its styles.
 */
export const OverlayStillSlidesOut: Story = {
	...OverlayBelowBreakpoint,
	globals: { motion: 'full' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(LAPTOP_VIEWPORT, () =>
			withMotionEnabled(async () => {
				const canvas = within(canvasElement);
				const panel = canvas.getByRole('complementary', { name: 'Details' });
				await waitFor(() =>
					expect(getComputedStyle(panel).transitionDuration).toBe('0s')
				);
				await withTokens({ '--ms-duration-normal': '2s' }, async () => {
					await userEvent.click(
						canvas.getByRole('button', { name: 'Collapse panel' })
					);
					await expect(getWidthTransition(panel)).toBeUndefined();
					await expect(getComputedStyle(panel).transitionProperty).toContain(
						'translate'
					);
					await expect(panel.offsetWidth).toBe(PANEL_WIDTH_PX);
					await waitFor(() => expect(panel).not.toBeInTheDocument());
				});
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
