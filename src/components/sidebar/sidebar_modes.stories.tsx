import type { Meta, StoryObj } from '@storybook/react-vite';
import { type MouseEvent, useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { AppBar } from '#components/app_bar/app_bar';
import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { IconButton } from '#components/icon_button/icon_button';
import { MenuItem } from '#components/menu_item/menu_item';
import { Sidebar, type SidebarProps } from '#components/sidebar/sidebar';
import { SidebarButton } from '#components/sidebar/sidebar_button';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarMenu } from '#components/sidebar/sidebar_menu';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { SidebarSection } from '#components/sidebar/sidebar_section';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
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
const EXPANDED_WIDTH_PX = 256;
const ICONS_WIDTH_PX = 52;
const RAIL_WIDTH_PX = 88;
/** Longer than the tooltip's 100 ms pointer-leave grace. */
const PAST_POINTER_LEAVE_GRACE_MS = 300;

type EntriesPageProps = Pick<
	SidebarProps,
	'collapsed' | 'collapsedTooltips' | 'side'
> & {
	initiallyOpen?: boolean;
};

/** As a client-side router does: a real navigation would leave the story. */
function stayOnPage(event: MouseEvent): void {
	event.preventDefault();
}

function wait(durationMs: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, durationMs));
}

const InboxCount = () => (
	<Badge shape="count" size="xs" variant="solid">
		12
	</Badge>
);

const ProjectActions = () => (
	<IconButton size="xs" icon="ms-icon-info" aria-label="Tunnels options" />
);

function Entries() {
	return (
		<>
			<SidebarButton icon="ms-icon-search">Search</SidebarButton>
			<SidebarLink
				href="#inbox"
				icon="ms-icon-info"
				aria-current="page"
				onClick={stayOnPage}
				end={<InboxCount />}
			>
				Inbox
			</SidebarLink>
			<SidebarSection title="Projects">
				<SidebarLink
					href="#tunnels"
					icon="ms-icon-check"
					onClick={stayOnPage}
					actions={<ProjectActions />}
				>
					Tunnels
				</SidebarLink>
			</SidebarSection>
		</>
	);
}

const AccountMenu = () => (
	<SidebarMenu
		label="Account"
		avatar={<Avatar name="Sonny Dev" decorative size="xs" />}
	>
		<MenuItem onClick={fn()}>Profile</MenuItem>
		<MenuItem onClick={fn()}>Sign out</MenuItem>
	</SidebarMenu>
);

function EntriesPage({
	initiallyOpen = false,
	...sidebarProps
}: Readonly<EntriesPageProps>) {
	const [isOpen, setIsOpen] = useState(initiallyOpen);
	const [width, setWidth] = useState<number>();

	return (
		<SidebarProvider isOpen={isOpen} onOpenChange={setIsOpen}>
			<div className="flex min-h-dvh flex-col">
				<AppBar start={<SidebarToggle />} title="Tunneler" />
				<div
					className={`flex flex-1 ${sidebarProps.side === 'right' ? 'flex-row-reverse' : ''}`}
				>
					<Sidebar
						{...sidebarProps}
						label="Main"
						footer={<AccountMenu />}
						width={width}
						onWidthChange={setWidth}
					>
						<Entries />
					</Sidebar>
					<main className="min-w-0 flex-1 p-6">
						<h1 className="mb-4 text-lg font-medium">Tunnels</h1>
						<p className="text-sm">The page stays next to the navigation.</p>
					</main>
				</div>
			</div>
		</SidebarProvider>
	);
}

const meta = {
	title: 'Components/Sidebar/Modes',
	component: EntriesPage,
	parameters: { layout: 'fullscreen' },
	args: { collapsed: 'icons' },
	argTypes: {
		collapsed: { control: 'select', options: ['icons', 'rail', 'hidden'] },
		collapsedTooltips: { control: 'boolean' },
		side: { control: 'select', options: ['left', 'right'] },
	},
} satisfies Meta<typeof EntriesPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Expanded: Story = {
	args: { initiallyOpen: true },
};

export const Icons: Story = {};

export const Rail: Story = {
	args: { collapsed: 'rail' },
};

export const ExpandedDark: Story = {
	...Expanded,
	globals: { theme: 'dark' },
};

export const IconsDark: Story = {
	globals: { theme: 'dark' },
};

export const RailDark: Story = {
	...Rail,
	globals: { theme: 'dark' },
};

async function atViewport(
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

function getPart(root: HTMLElement, slot: string): HTMLElement {
	const part = root.querySelector<HTMLElement>(`[data-ms-slot="${slot}"]`);
	if (!part) throw new Error(`expected a ${slot}`);
	return part;
}

function getInbox(column: HTMLElement): HTMLElement {
	return within(column).getByRole('link', { name: /^Inbox/ });
}

function hasWidthTransition(element: HTMLElement): boolean {
	return element
		.getAnimations()
		.some(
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

async function expectAnimatedWidth(
	canvasElement: HTMLElement,
	width: number
): Promise<void> {
	const column = getColumn(canvasElement);
	await userEvent.click(getToggle(canvasElement));
	await waitFor(() => expect(hasWidthTransition(column)).toBe(true));
	await expectWidth(column, width);
}

async function expandAndCollapse(
	canvasElement: HTMLElement,
	collapsedWidth: number
): Promise<void> {
	const column = getColumn(canvasElement);
	await expectWidth(column, collapsedWidth);
	await expect(within(column).queryByRole('separator')).toBeNull();
	await expect(getToggle(canvasElement)).toHaveAccessibleName(
		'Expand navigation'
	);

	await expectAnimatedWidth(canvasElement, EXPANDED_WIDTH_PX);
	await expect(within(column).getByRole('separator')).toBeVisible();
	await expect(getToggle(canvasElement)).toHaveAccessibleName(
		'Collapse navigation'
	);

	await expectAnimatedWidth(canvasElement, collapsedWidth);
	await expect(column).not.toHaveAttribute('inert');
}

function animatesWidth(collapsedWidth: number): Story['play'] {
	return ({ canvasElement }) =>
		atViewport(DESKTOP_VIEWPORT, () =>
			withMotionEnabled(() => expandAndCollapse(canvasElement, collapsedWidth))
		);
}

export const AnimatesBetweenExpandedAndIcons: Story = {
	globals: { motion: 'full' },
	tags: ['!dev', '!autodocs'],
	play: animatesWidth(ICONS_WIDTH_PX),
};

export const AnimatesBetweenExpandedAndRail: Story = {
	...Rail,
	globals: { motion: 'full' },
	tags: ['!dev', '!autodocs'],
	play: animatesWidth(RAIL_WIDTH_PX),
};

/** A resized column narrows to the width of its mode, then comes back. */
export const KeepsTheResizedWidth: Story = {
	args: { initiallyOpen: true },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		atViewport(DESKTOP_VIEWPORT, async () => {
			const column = getColumn(canvasElement);
			within(column).getByRole('separator').focus();
			await userEvent.keyboard('{End}');
			await expectWidth(column, 500);

			await userEvent.click(getToggle(canvasElement));
			await expectWidth(column, ICONS_WIDTH_PX);

			await userEvent.click(getToggle(canvasElement));
			await expectWidth(column, 500);
			await doubleClickElement(getPart(column, 'sidebar-resize-grip'));
			await expectWidth(column, EXPANDED_WIDTH_PX);
		}),
};

async function expectNoTooltip(canvasElement: HTMLElement): Promise<void> {
	await waitFor(() =>
		expect(getPortalScope(canvasElement).queryByRole('tooltip')).toBeNull()
	);
}

async function expectTooltip(
	canvasElement: HTMLElement,
	label: string
): Promise<HTMLElement> {
	const tooltip = await getPortalScope(canvasElement).findByRole('tooltip');
	await expect(tooltip).toHaveTextContent(label);
	return tooltip;
}

export const ShowsTheLabelInATooltip: Story = {
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		atViewport(DESKTOP_VIEWPORT, async () => {
			const column = getColumn(canvasElement);
			const inbox = getInbox(column);
			const search = within(column).getByRole('button', { name: 'Search' });
			// One instance keeps the pointer position: moving to the tooltip leaves
			// the entry and enters the tooltip with no gap for the grace to expire in.
			const pointer = userEvent.setup();

			await pointer.hover(inbox);
			const tooltip = await expectTooltip(canvasElement, 'Inbox');
			await waitFor(() =>
				expect(tooltip.getBoundingClientRect().left).toBeGreaterThanOrEqual(
					inbox.getBoundingClientRect().right
				)
			);
			await expect(inbox).not.toHaveAttribute('aria-describedby');
			await pointer.hover(tooltip);
			await wait(PAST_POINTER_LEAVE_GRACE_MS);
			await expect(tooltip).toBeVisible();
			await pointer.unhover(tooltip);
			await expectNoTooltip(canvasElement);

			getToggle(canvasElement).focus();
			await userEvent.tab();
			await expectFocusOn(search);
			await expectTooltip(canvasElement, 'Search');
			await userEvent.keyboard('{Escape}');
			await expectNoTooltip(canvasElement);
		}),
};

export const ShowsTheTooltipBeforeARightColumn: Story = {
	args: { side: 'right' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		atViewport(DESKTOP_VIEWPORT, async () => {
			const inbox = getInbox(getColumn(canvasElement));

			await userEvent.hover(inbox);

			const tooltip = await expectTooltip(canvasElement, 'Inbox');
			await waitFor(() =>
				expect(tooltip.getBoundingClientRect().right).toBeLessThanOrEqual(
					inbox.getBoundingClientRect().left
				)
			);
		}),
};

export const NarrowsARightColumnToARail: Story = {
	args: { collapsed: 'rail', side: 'right' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		atViewport(DESKTOP_VIEWPORT, () =>
			expectWidth(getColumn(canvasElement), RAIL_WIDTH_PX)
		),
};

export const ShowsNoTooltipWhenTurnedOff: Story = {
	args: { collapsedTooltips: false },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		atViewport(DESKTOP_VIEWPORT, async () => {
			await userEvent.hover(getInbox(getColumn(canvasElement)));

			await expectNoTooltip(canvasElement);
		}),
};

export const DrawsIconsAlone: Story = {
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		atViewport(DESKTOP_VIEWPORT, async () => {
			const column = getColumn(canvasElement);
			const inbox = getInbox(column);

			const label = within(inbox).getByText('Inbox');
			await expect(label.getBoundingClientRect().width).toBeLessThanOrEqual(1);
			const badge = getPart(inbox, 'sidebar-item-badge');
			const icon = getPart(inbox, 'sidebar-link-icon');
			await expect(getComputedStyle(inbox).borderTopWidth).toBe('2px');
			await expect(inbox.offsetHeight).toBe(
				within(getColumn(canvasElement)).getByRole('button', {
					name: 'Search',
				}).offsetHeight
			);
			await expect(badge.getBoundingClientRect().left).toBeLessThan(
				icon.getBoundingClientRect().right + 8
			);
			await expect(badge.getBoundingClientRect().top).toBeLessThan(
				icon.getBoundingClientRect().top
			);
			const title = within(column).getByText('Projects');
			await expect(title.getBoundingClientRect().width).toBeLessThanOrEqual(1);
			await expect(getPart(column, 'sidebar-section-separator')).toBeVisible();
			await expect(
				within(column).getByRole('group', { name: 'Projects' })
			).toBeVisible();
			await expect(
				within(column).queryByRole('button', { name: 'Tunnels options' })
			).toBeNull();
		}),
};

export const DrawsRailItems: Story = {
	...Rail,
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		atViewport(DESKTOP_VIEWPORT, async () => {
			const inbox = getInbox(getColumn(canvasElement));

			const label = within(inbox).getByText('Inbox');
			await expect(label).toBeVisible();
			await expect(label.getBoundingClientRect().top).toBeGreaterThanOrEqual(
				getPart(inbox, 'sidebar-link-icon').getBoundingClientRect().bottom
			);
			await userEvent.hover(inbox);
			await expectNoTooltip(canvasElement);
		}),
};

export const KeepsFocusOnAnEntry: Story = {
	args: { initiallyOpen: true },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		atViewport(DESKTOP_VIEWPORT, async () => {
			const column = getColumn(canvasElement);
			const inbox = getInbox(column);
			inbox.focus();

			getToggle(canvasElement).click();

			await expectWidth(column, ICONS_WIDTH_PX);
			await expect(getInbox(column)).toBe(inbox);
			await expectFocusOn(inbox);
		}),
};

export const MovesFocusFromHiddenActions: Story = {
	args: { initiallyOpen: true },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		atViewport(DESKTOP_VIEWPORT, async () => {
			const column = getColumn(canvasElement);
			within(column).getByRole('button', { name: 'Tunnels options' }).focus();

			getToggle(canvasElement).click();

			await waitFor(() => expectFocusOn(getToggle(canvasElement)));
		}),
};

export const OpensTheMenuOfAnIcon: Story = {
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		atViewport(DESKTOP_VIEWPORT, async () => {
			const trigger = within(getColumn(canvasElement)).getByRole('button', {
				name: 'Account',
			});

			await userEvent.click(trigger);

			const menu = await getPortalScope(canvasElement).findByRole('menu');
			await expect(trigger).toHaveAttribute('aria-expanded', 'true');
			await expect(menu.getBoundingClientRect().left).toBeGreaterThanOrEqual(
				trigger.getBoundingClientRect().right
			);
			await expectNoTooltip(canvasElement);
			await userEvent.keyboard('{Escape}');
			await waitFor(() => expectFocusOn(trigger));
		}),
};

/** Below the breakpoint the column opens over the page, expanded whatever its mode. */
export const StaysExpandedOverThePage: Story = {
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		atViewport(NARROW_VIEWPORT, async () => {
			const toggle = getToggle(canvasElement);
			await waitFor(() =>
				expect(toggle).toHaveAttribute('aria-haspopup', 'dialog')
			);

			await userEvent.click(toggle);

			const dialog = await getPortalScope(canvasElement).findByRole('dialog', {
				name: 'Main',
			});
			await waitForDialogOpen(dialog);
			await expect(within(dialog).getByText('Projects')).toBeVisible();
			await expect(
				within(getInbox(dialog)).getByText('Inbox').getBoundingClientRect()
					.width
			).toBeGreaterThan(1);
			await expect(
				within(dialog).getByRole('button', { name: 'Tunnels options' })
			).toBeVisible();
			await userEvent.hover(getInbox(dialog));
			await expectNoTooltip(canvasElement);

			await userEvent.keyboard('{Escape}');
			await waitForRemoval(() =>
				getPortalScope(canvasElement).queryByRole('dialog')
			);
		}),
};

export const AlignsTheFooterOverThePage: Story = {
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		atViewport(NARROW_VIEWPORT, async () => {
			const toggle = getToggle(canvasElement);
			await waitFor(() =>
				expect(toggle).toHaveAttribute('aria-haspopup', 'dialog')
			);

			await userEvent.click(toggle);

			const dialog = await getPortalScope(canvasElement).findByRole('dialog', {
				name: 'Main',
			});
			await waitForDialogOpen(dialog);
			const entry = within(dialog).getByRole('button', { name: 'Search' });
			const footerEntry = within(dialog).getByRole('button', {
				name: 'Account',
			});
			await expect(footerEntry.getBoundingClientRect().left).toBeCloseTo(
				entry.getBoundingClientRect().left
			);
			await expect(footerEntry.getBoundingClientRect().width).toBeCloseTo(
				entry.getBoundingClientRect().width
			);

			await userEvent.keyboard('{Escape}');
			await waitForRemoval(() =>
				getPortalScope(canvasElement).queryByRole('dialog')
			);
		}),
};
