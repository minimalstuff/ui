import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Sidebar } from '#components/sidebar/sidebar';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { setViewport, doubleClickElement } from '#storybook/browser_page';
import { SIDEBAR_ARG_TYPES } from '#storybook/demos/sidebar/demo_arg_types';
import { SidebarDemoPage } from '#storybook/demos/sidebar/demo_page';
import { SidebarDemoPreview } from '#storybook/demos/sidebar/demo_preview';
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

const USAGE = `const [isOpen, setIsOpen] = useState(true);
const [width, setWidth] = useState<number>();

<SidebarProvider isOpen={isOpen} onOpenChange={setIsOpen}>
  <AppBar start={<SidebarToggle />} title="Tunneler" />
  <Sidebar label="Main" collapsed="icons" width={width} onWidthChange={setWidth}
    header={<Brand />}
    footer={
      <SidebarMenu label="Sonny" avatar={<Avatar name="Sonny Dev" decorative size="xs" />}>
        <MenuItem onClick={signOut}>Sign out</MenuItem>
      </SidebarMenu>
    }>
    <SidebarButton icon="i-mdi-magnify" onClick={openSearch}>Search</SidebarButton>
    <SidebarLink href="/projects" icon="i-mdi-folder-outline"
      aria-label="Projects, 12 open"
      end={<Badge shape="count" size="xs" variant="solid">12</Badge>}
      actions={<IconButton size="xs" icon="i-mdi-dots-horizontal" aria-label="Projects options" />}>
      Projects
    </SidebarLink>
    <SidebarSection title="Shortcuts">
      <SidebarLink href="/tunnels" icon="i-mdi-lan-connect">Active tunnels</SidebarLink>
    </SidebarSection>
  </Sidebar>
</SidebarProvider>`;

/** Whole pages get their own frame in the docs, with their own viewport. */
const PAGE_DOCS = {
	docs: { story: { inline: false, iframeHeight: '34rem' } },
};

const meta = {
	title: 'Components/Sidebar',
	component: SidebarDemoPage,
	parameters: {
		layout: 'fullscreen',
		docs: { source: { code: USAGE, language: 'tsx' } },
	},
	tags: ['autodocs'],
	argTypes: SIDEBAR_ARG_TYPES,
	args: {
		label: 'Main',
		side: 'left',
		collapsed: 'hidden',
		collapsedTooltips: true,
		isResizable: false,
		minWidth: 200,
		maxWidth: 500,
		as: 'nav',
		unstyled: false,
		overlayBelow: 'md',
		initiallyOpen: true,
		showCounters: true,
		showActions: true,
		sectionTitle: 'Shortcuts',
		sectionUnstyled: false,
		entryUnstyled: false,
		showFoldButton: true,
		hasAvatar: true,
		menuAlign: 'end',
		toggleUnstyled: false,
	},
} satisfies Meta<typeof SidebarDemoPage>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Every option is in the Controls panel. Pick a `collapsed` mode, or press the
 * toggle, to fold the column.
 */
export const Default: Story = {
	args: { label: 'Workspace', collapsed: 'icons', overlayBelow: 'never' },
	render: (args) => <SidebarDemoPreview {...args} />,
};

/** Folded to `icons`: the entries keep their icon, with their label in a tooltip. */
export const Icons: Story = {
	...Default,
	args: { ...Default.args, initiallyOpen: false },
};

/** Folded to a `rail`: each icon above its label. */
export const Rail: Story = {
	...Default,
	args: { ...Default.args, collapsed: 'rail', initiallyOpen: false },
};

/** Folded with `collapsed="hidden"`, the default: the column leaves the view. */
export const Hidden: Story = {
	...Default,
	args: { ...Default.args, collapsed: 'hidden', initiallyOpen: false },
};

/** Entries need no `icon`: none takes room in the open column, and the narrowed column shows the initial of the label. */
export const EntriesWithoutIcon: Story = {
	...Default,
	tags: ['!dev', '!autodocs'],
	render: () => (
		<div className="flex h-64 gap-6">
			{(['hidden', 'icons', 'rail'] as const).map((collapsed) => (
				<SidebarProvider
					key={collapsed}
					isOpen={collapsed === 'hidden'}
					onOpenChange={() => {}}
					overlayBelow="never"
				>
					<Sidebar label={`Without icons, ${collapsed}`} collapsed={collapsed}>
						<SidebarLink href="#tunnels" aria-current="page">
							Tunnels
						</SidebarLink>
						<SidebarLink href="#projects">Projects</SidebarLink>
					</Sidebar>
				</SidebarProvider>
			))}
		</div>
	),
	play: async ({ canvasElement }) => {
		const opened = within(
			within(canvasElement).getByRole('navigation', {
				name: 'Without icons, hidden',
			})
		);
		await expect(opened.getByRole('link', { name: 'Tunnels' })).toBeVisible();
		const graphics = opened
			.getByRole('link', { name: 'Tunnels' })
			.querySelectorAll('[data-ms-slot="sidebar-link-icon"]');
		const widths = [...graphics].map(
			(graphic) => graphic.getBoundingClientRect().width
		);
		await expect(widths.every((width) => width === 0)).toBe(true);
	},
};

/** A whole page: an `AppBar` holds the toggle, the column sits next to the content. */
export const FullApp: Story = {
	parameters: PAGE_DOCS,
};

/** Drag the inner edge, use the arrow keys, click it to cycle the widths, double-click to reset. */
export const Resizable: Story = {
	...FullApp,
	args: { isResizable: true, collapsed: 'icons' },
};

export const RightSide: Story = {
	...FullApp,
	args: { side: 'right', radius: 'lg', collapsed: 'icons' },
};

/** Below the breakpoint the sidebar opens over the page: press the toggle. */
export const OverThePage: Story = {
	...FullApp,
	args: { overlayBelow: 'xl' },
	globals: { viewport: { value: 'mobile2' } },
};

/** Every class prop of the column. The last three show over the page, on a narrow screen. */
export const CustomClasses: Story = {
	...FullApp,
	args: {
		isResizable: true,
		className: 'bg-blue-50 dark:bg-blue-950',
		headerClassName: 'bg-blue-100 dark:bg-blue-900',
		contentClassName: 'bg-blue-50 dark:bg-blue-950',
		footerClassName: 'bg-blue-100 dark:bg-blue-900',
		resizeHandleClassName: 'bg-blue-300 dark:bg-blue-700',
		overlayClassName: 'bg-blue-50 dark:bg-blue-950',
		backdropClassName: 'bg-blue-900/60',
		closeButtonClassName: 'bg-blue-200 dark:bg-blue-800',
	},
};

export const Dark: Story = {
	...FullApp,
	args: { collapsed: 'icons' },
	globals: { theme: 'dark' },
};

/** The centre of the column, border left out: where its icons sit once narrowed. */
async function expectCentredMark(canvasElement: HTMLElement): Promise<void> {
	const column = getColumn(canvasElement);
	const mark = column.querySelector(
		'[data-ms-slot="sidebar-header"] [aria-hidden="true"]'
	);
	if (!mark) throw new Error('expected a mark in the header');
	await waitFor(() => {
		const columnCentre =
			column.getBoundingClientRect().left + column.clientWidth / 2;
		const { left, width } = mark.getBoundingClientRect();
		return expect(left + width / 2).toBeCloseTo(columnCentre, 0);
	});
}

export const CentresTheMarkInIcons: Story = {
	...Icons,
	args: { ...Icons.args, label: 'Main' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) => expectCentredMark(canvasElement),
};

export const CentresTheMarkInRail: Story = {
	...Rail,
	args: { ...Rail.args, label: 'Main' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) => expectCentredMark(canvasElement),
};

export const WorksWithoutAFoldButton: Story = {
	...FullApp,
	args: { showFoldButton: false },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(DESKTOP_VIEWPORT, async () => {
			const toggle = getToggle(canvasElement);
			await expect(
				within(getColumn(canvasElement)).queryByRole('button', {
					name: 'Collapse sidebar',
				})
			).not.toBeInTheDocument();

			await userEvent.click(toggle);

			await expect(toggle).toHaveAttribute('aria-expanded', 'false');
		}),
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
		within(column).getByRole('button', { name: 'Collapse sidebar' })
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
	...FullApp,
	globals: { motion: 'full' },
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(DESKTOP_VIEWPORT, () =>
			withMotionEnabled(() => collapseAndExpand(canvasElement))
		),
};

export const NoAnimationUnderReducedMotion: Story = {
	...FullApp,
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
	...FullApp,
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(NARROW_VIEWPORT, async () => {
			const toggle = getToggle(canvasElement);
			await waitForOverlayLayout(toggle);
			await expect(toggle).toHaveAttribute('aria-expanded', 'false');

			const dialog = await openOverlay(canvasElement);
			await expect(dialog).toHaveAttribute('aria-modal', 'true');
			await expect(toggle).toHaveAttribute('aria-expanded', 'true');
			await userEvent.click(within(dialog).getByRole('link', { name: 'Team' }));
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
	...FullApp,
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
	...FullApp,
	tags: ['!dev', '!autodocs'],
	play: ({ canvasElement }) =>
		withViewport(DESKTOP_VIEWPORT, async () => {
			within(canvasElement).getByRole('link', { name: 'Team' }).focus();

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
