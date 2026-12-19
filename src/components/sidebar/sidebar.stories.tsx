import type { Meta, StoryObj } from '@storybook/react-vite';
import { type MouseEvent, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { AppBar } from '#components/app_bar/app_bar';
import { Button } from '#components/button/button';
import { Sidebar, type SidebarProps } from '#components/sidebar/sidebar';
import type { SidebarOverlayBelow } from '#components/sidebar/sidebar_overlay_below';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import { useSidebar } from '#components/sidebar/use_sidebar';
import { doubleClickElement, setViewport } from '#storybook/browser_page';
import {
	expectFocusOn,
	getPortalScope,
	waitForDialogOpen,
	waitForRemoval,
} from '#storybook/play_helpers';
import { withMotionEnabled } from '#storybook/play_tokens';

const DESKTOP_VIEWPORT = { width: 1440, height: 900 };
const NARROW_VIEWPORT = { width: 600, height: 800 };
const SMALL_SCREEN_VIEWPORT = { width: 700, height: 800 };
const DEFAULT_WIDTH_PX = 256;
const KEYBOARD_STEP_PX = 16;
const MIN_WIDTH_PX = 200;
const MAX_WIDTH_PX = 500;
const PAGES = ['Overview', 'Tunnels', 'Domains', 'Tokens', 'Settings'];

type PageProps = Omit<SidebarProps, 'label' | 'children' | 'header'> & {
	overlayBelow?: SidebarOverlayBelow;
	initiallyOpen?: boolean;
	isResizable?: boolean;
};

function FoldButton() {
	const { toggle } = useSidebar();
	return (
		<Button variant="ghost" size="sm" onClick={toggle}>
			Fold the column
		</Button>
	);
}

/** As a client-side router does: a real navigation would leave the story. */
function stayOnPage(event: MouseEvent): void {
	event.preventDefault();
}

function PageLinks() {
	return (
		<ul className="flex flex-col gap-1">
			{PAGES.map((page) => (
				<li key={page}>
					<a
						className="block py-1"
						href={`#${page.toLowerCase()}`}
						onClick={stayOnPage}
					>
						{page}
					</a>
				</li>
			))}
		</ul>
	);
}

function SidebarPage({
	overlayBelow,
	initiallyOpen = true,
	isResizable = false,
	...sidebarProps
}: Readonly<PageProps>) {
	const [isOpen, setIsOpen] = useState(initiallyOpen);
	const [width, setWidth] = useState<number>();

	return (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={setIsOpen}
			overlayBelow={overlayBelow}
		>
			<AppBar start={<SidebarToggle />} title="Tunneler" />
			<div className="flex min-h-dvh">
				<Sidebar
					{...sidebarProps}
					label="Main"
					header={<strong>Workspace</strong>}
					footer={<FoldButton />}
					width={width}
					onWidthChange={isResizable ? setWidth : undefined}
				>
					<PageLinks />
				</Sidebar>
				<main className="min-w-0 flex-1 p-6">
					<h1 className="mb-4 text-lg font-medium">Tunnels</h1>
					<p className="text-sm">The page stays next to the navigation.</p>
				</main>
			</div>
		</SidebarProvider>
	);
}
SidebarPage.displayName = 'Sidebar';

/** The column and its toggle alone, small enough for the overview. */
function SidebarPreview({ side, radius, unstyled, as }: Readonly<PageProps>) {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={setIsOpen}
			overlayBelow="never"
		>
			<div className="flex h-72 items-start gap-2">
				<Sidebar
					side={side}
					radius={radius}
					unstyled={unstyled}
					as={as}
					label="Workspace"
					header={<strong>Workspace</strong>}
					className="h-full"
				>
					<PageLinks />
				</Sidebar>
				<SidebarToggle />
			</div>
		</SidebarProvider>
	);
}

const meta = {
	title: 'Components/Sidebar',
	component: SidebarPage,
	parameters: { layout: 'fullscreen' },
	tags: ['autodocs'],
	argTypes: {
		side: { control: 'select', options: ['left', 'right'] },
		overlayBelow: { control: 'select', options: ['md', 'lg', 'xl', 'never'] },
		radius: {
			control: 'select',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		as: { control: 'select', options: ['nav', 'aside'] },
		unstyled: { control: 'boolean' },
	},
} satisfies Meta<typeof SidebarPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: (args) => <SidebarPreview {...args} />,
};

/** A whole page: an `AppBar` holds the toggle, the column holds free content. */
export const FullApp: Story = {};

export const RightSide: Story = {
	args: { side: 'right', radius: 'lg' },
	decorators: [
		(StoryFragment) => (
			<div dir="ltr" className="[&_.flex.min-h-dvh]:flex-row-reverse">
				<StoryFragment />
			</div>
		),
	],
};

export const Resizable: Story = {
	args: { isResizable: true },
};

export const Collapsed: Story = {
	args: { initiallyOpen: false },
};

export const Dark: Story = {
	globals: { theme: 'dark' },
};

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

function getColumn(canvasElement: HTMLElement): HTMLElement {
	return within(canvasElement).getByRole('navigation', { name: 'Main' });
}

function getToggle(canvasElement: HTMLElement): HTMLElement {
	const toggle = canvasElement.querySelector<HTMLElement>(
		'[data-ms-slot="sidebar-toggle"]'
	);
	if (!toggle) throw new Error('expected a sidebar toggle');
	return toggle;
}

function findWidthTransition(element: HTMLElement): Animation | undefined {
	return element
		.getAnimations()
		.find(
			(animation) =>
				animation instanceof CSSTransition &&
				animation.transitionProperty === 'width'
		);
}

async function expectWidth(element: HTMLElement, width: number): Promise<void> {
	await waitFor(() =>
		expect(element.getBoundingClientRect().width).toBe(width)
	);
}

async function collapseAndExpand(canvasElement: HTMLElement): Promise<void> {
	const column = getColumn(canvasElement);
	const toggle = getToggle(canvasElement);
	await expect(toggle).toHaveAttribute('aria-expanded', 'true');
	await expect(toggle).toHaveAttribute('aria-controls', column.id);
	await expectWidth(column, DEFAULT_WIDTH_PX);

	await userEvent.click(
		within(column).getByRole('button', { name: 'Fold the column' })
	);

	await waitFor(() => expect(findWidthTransition(column)).toBeDefined());
	await expect(toggle).toHaveAttribute('aria-expanded', 'false');
	await expect(column).toHaveAttribute('inert');
	await expectFocusOn(toggle);
	await expectWidth(column, 0);
	await waitFor(() =>
		expect(getComputedStyle(column).visibility).toBe('hidden')
	);

	await userEvent.click(toggle);

	await expect(toggle).toHaveAttribute('aria-expanded', 'true');
	await expectWidth(column, DEFAULT_WIDTH_PX);
}

export const CollapsesAtDesktopWidth: Story = {
	globals: { motion: 'full' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(DESKTOP_VIEWPORT, () =>
			withMotionEnabled(() => collapseAndExpand(canvasElement))
		),
};

export const NoAnimationUnderReducedMotion: Story = {
	globals: { motion: 'reduced' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(DESKTOP_VIEWPORT, () =>
			withMotionEnabled(async () => {
				const column = getColumn(canvasElement);

				await userEvent.click(getToggle(canvasElement));

				await expect(findWidthTransition(column)).toBeUndefined();
				await expect(column.getBoundingClientRect().width).toBe(0);
			})
		),
};

/** The breakpoint follows the media query, whose change event comes after the resize. */
async function waitForOverlayLayout(toggle: HTMLElement): Promise<void> {
	await waitFor(() =>
		expect(toggle).toHaveAttribute('aria-haspopup', 'dialog')
	);
}

async function openOverlay(canvasElement: HTMLElement): Promise<HTMLElement> {
	const toggle = getToggle(canvasElement);
	await waitForOverlayLayout(toggle);
	await userEvent.click(toggle);
	const dialog = await getPortalScope(canvasElement).findByRole('dialog', {
		name: 'Main',
	});
	await waitForDialogOpen(dialog);
	return dialog;
}

async function expectOverlayClosed(canvasElement: HTMLElement): Promise<void> {
	await waitForRemoval(() =>
		getPortalScope(canvasElement).queryByRole('dialog')
	);
	const toggle = getToggle(canvasElement);
	await expect(toggle).toHaveAttribute('aria-expanded', 'false');
	await waitFor(() => expectFocusOn(toggle));
}

export const OpensOverThePageAtNarrowWidth: Story = {
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(NARROW_VIEWPORT, async () => {
			const toggle = getToggle(canvasElement);
			await waitForOverlayLayout(toggle);
			await expect(toggle).toHaveAttribute('aria-expanded', 'false');

			const dialog = await openOverlay(canvasElement);
			await expect(dialog).toHaveAttribute('aria-modal', 'true');
			await expect(toggle).toHaveAttribute('aria-expanded', 'true');
			await userEvent.click(
				within(dialog).getByRole('link', { name: 'Domains' })
			);
			await expectOverlayClosed(canvasElement);

			await openOverlay(canvasElement);
			await userEvent.keyboard('{Escape}');
			await expectOverlayClosed(canvasElement);

			await openOverlay(canvasElement);
			const backdrop = canvasElement.ownerDocument.querySelector(
				'[data-ms-slot="sidebar-overlay-backdrop"]'
			);
			if (!backdrop) throw new Error('expected a backdrop');
			await userEvent.click(backdrop);
			await expectOverlayClosed(canvasElement);
		}),
};

export const ClosesWhenTheScreenWidens: Story = {
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(NARROW_VIEWPORT, async () => {
			await openOverlay(canvasElement);

			await setViewport(DESKTOP_VIEWPORT.width, DESKTOP_VIEWPORT.height);

			await waitForRemoval(() =>
				getPortalScope(canvasElement).queryByRole('dialog')
			);
			await expectWidth(getColumn(canvasElement), DEFAULT_WIDTH_PX);
			await expectFocusOn(getToggle(canvasElement));
		}),
};

export const KeepsFocusWhenTheScreenNarrows: Story = {
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(DESKTOP_VIEWPORT, async () => {
			within(canvasElement).getByRole('link', { name: 'Tunnels' }).focus();

			await setViewport(NARROW_VIEWPORT.width, NARROW_VIEWPORT.height);

			await waitFor(() => expectFocusOn(getToggle(canvasElement)));
		}),
};

/** Still wide enough for the resize handle, but below the breakpoint. */
export const KeepsFocusWhenTheScreenNarrowsUnderTheHandle: Story = {
	...Resizable,
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(DESKTOP_VIEWPORT, async () => {
			within(getColumn(canvasElement)).getByRole('separator').focus();

			await setViewport(SMALL_SCREEN_VIEWPORT.width, NARROW_VIEWPORT.height);

			await waitFor(() => expectFocusOn(getToggle(canvasElement)));
		}),
};

export const ResizesAtDesktopWidth: Story = {
	...Resizable,
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(DESKTOP_VIEWPORT, async () => {
			const column = getColumn(canvasElement);
			const handle = within(column).getByRole('separator');
			await expect(handle).toHaveAttribute(
				'aria-valuemin',
				String(MIN_WIDTH_PX)
			);
			await expect(handle).toHaveAttribute(
				'aria-valuemax',
				String(MAX_WIDTH_PX)
			);

			handle.focus();
			await userEvent.keyboard('{ArrowRight}');
			await expectWidth(column, DEFAULT_WIDTH_PX + KEYBOARD_STEP_PX);
			await userEvent.keyboard('{End}');
			await expectWidth(column, MAX_WIDTH_PX);
			await userEvent.keyboard('{Home}');
			await expectWidth(column, MIN_WIDTH_PX);

			const grip = handle.querySelector('[data-ms-slot="sidebar-resize-grip"]');
			if (!grip) throw new Error('expected a resize grip');
			await doubleClickElement(grip);
			await expectWidth(column, DEFAULT_WIDTH_PX);
		}),
};
