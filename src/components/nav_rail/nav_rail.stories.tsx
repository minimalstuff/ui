import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { IconButton } from '#components/icon_button/icon_button';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailButton } from '#components/nav_rail/nav_rail_button';
import { NavRailLink } from '#components/nav_rail/nav_rail_link';
import { NavRailMenu } from '#components/nav_rail/nav_rail_menu';
import { TabBar } from '#components/tab_bar/tab_bar';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';
import { expectFocusOn } from '#storybook/play_helpers';

const DEFAULT_WIDTH_PX = 88;
const TALL_HEIGHT = '40rem';
const SHORT_HEIGHT = '18rem';

type DemoRailProps = {
	height?: string;
	unstyled?: boolean;
};

function DemoRail({
	height = TALL_HEIGHT,
	unstyled = false,
}: Readonly<DemoRailProps>) {
	return (
		<div style={{ display: 'flex', height }}>
			<NavRail
				aria-label="Primary"
				unstyled={unstyled}
				header={
					<a href="#home" aria-label="My app">
						<span
							aria-hidden="true"
							className="i-mdi-hexagon-multiple"
							style={{ display: 'block', width: 44, height: 44 }}
						/>
					</a>
				}
				footer={
					<>
						<NavRailLink href="#settings" icon="i-mdi-cog">
							Settings
						</NavRailLink>
						<li style={{ display: 'flex', justifyContent: 'center' }}>
							<Menu
								trigger={
									<IconButton
										icon="i-mdi-account-circle"
										aria-label="Account"
									/>
								}
							>
								<MenuItem onClick={() => {}}>Sign out</MenuItem>
							</Menu>
						</li>
					</>
				}
			>
				<NavRailLink href="#home" icon="i-mdi-home" aria-current="page">
					Home
				</NavRailLink>
				<NavRailButton icon="i-mdi-magnify" aria-expanded>
					Recherche
				</NavRailButton>
				<NavRailLink href="#watching" icon="i-mdi-play">
					Watching
				</NavRailLink>
				<NavRailLink
					href="#sort"
					icon="i-mdi-cards"
					aria-label="Sort, 7 to sort"
					badge={
						<Badge shape="count" size="xs" color="warning" variant="solid">
							7
						</Badge>
					}
				>
					Sort
				</NavRailLink>
				<NavRailLink href="#season" icon="i-mdi-calendar-plus">
					Season
				</NavRailLink>
				<NavRailLink href="#proposals" icon="i-mdi-creation">
					Propositions de listes
				</NavRailLink>
			</NavRail>
		</div>
	);
}

const meta = {
	title: 'Components/NavRail',
	component: NavRail,
	parameters: { layout: 'fullscreen' },
	tags: ['autodocs'],
	argTypes: {
		unstyled: {
			control: 'boolean',
			description: 'Strip the surface, border, padding and spacing',
		},
		children: { control: false },
		header: { control: false },
		footer: { control: false },
	},
	args: {
		'aria-label': 'Primary',
		children: null,
	},
} satisfies Meta<typeof NavRail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <DemoRail />,
};

export const Dark: Story = {
	render: () => <DemoRail />,
	globals: { theme: 'dark' },
};

export const ScrollsWhenTooShort: Story = {
	render: () => <DemoRail height={SHORT_HEIGHT} />,
};

export const Unstyled: Story = {
	render: () => <DemoRail unstyled />,
};

const GLASS_HOOKS = {
	'--ms-nav-rail-bg':
		'color-mix(in oklab, var(--ms-color-surface-overlay) 60%, transparent)',
	'--ms-nav-rail-backdrop-filter': 'blur(14px)',
	background:
		'linear-gradient(135deg, var(--ms-color-primary), var(--ms-color-success))',
} as CSSProperties;

export const Glass: Story = {
	render: () => (
		<div style={GLASS_HOOKS}>
			<DemoRail />
		</div>
	),
};

export const FooterSitsAtTheBottom: Story = {
	...Default,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvas }) => {
		const rail = canvas.getByRole('navigation', { name: 'Primary' });
		const footer = canvas.getAllByRole('list')[1];
		const railBox = rail.getBoundingClientRect();
		await expect(railBox.width).toBe(DEFAULT_WIDTH_PX);
		await expect(
			railBox.bottom - (footer?.getBoundingClientRect().bottom ?? 0)
		).toBeCloseTo(Number.parseFloat(getComputedStyle(rail).paddingBottom), 0);
	},
};

export const BoldLabelFitsTheDefaultWidth: Story = {
	...Default,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvas }) => {
		const label = canvas.getByText('Recherche');
		await expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth);
		const long = canvas.getByText('Propositions de listes');
		await expect(long.scrollWidth).toBeGreaterThan(long.clientWidth);
		await expect(getComputedStyle(long).textOverflow).toBe('ellipsis');
	},
};

export const ShortRailScrollsToTheFooter: Story = {
	...ScrollsWhenTooShort,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvas }) => {
		const rail = canvas.getByRole('navigation', { name: 'Primary' });
		await expect(rail.scrollHeight).toBeGreaterThan(rail.clientHeight);
		await expect(rail.scrollWidth).toBeLessThanOrEqual(rail.clientWidth);
		const account = canvas.getByRole('button', { name: 'Account' });
		account.focus();
		await expect(account.getBoundingClientRect().bottom).toBeLessThanOrEqual(
			rail.getBoundingClientRect().bottom
		);
	},
};

export const KeyboardFocus: Story = {
	...Default,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvas }) => {
		await userEvent.tab();
		await userEvent.tab();
		const home = canvas.getByRole('link', { name: 'Home' });
		await expectFocusOn(home);
		await expect(getComputedStyle(home).outlineStyle).not.toBe('none');
		await expect(getComputedStyle(home).fontWeight).toBe('600');
	},
};

export const FooterMenuGivesFocusBack: Story = {
	...Default,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('button', { name: 'Account' });
		await userEvent.click(trigger);
		const page = within(canvasElement.ownerDocument.body);
		await waitFor(() =>
			expect(page.getByRole('menuitem', { name: 'Sign out' })).toBeVisible()
		);
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expectFocusOn(trigger));
	},
};

function RailBesideTabBar() {
	return (
		<div style={{ display: 'flex', gap: '2rem', alignItems: 'start' }}>
			<NavRail aria-label="Rail">
				<NavRailLink href="#a" icon="i-mdi-home" aria-current="page">
					Current rail
				</NavRailLink>
				<NavRailLink href="#b" icon="i-mdi-inbox">
					Idle rail
				</NavRailLink>
			</NavRail>
			<TabBar aria-label="Bar">
				<TabBarLink href="#a" icon="i-mdi-home" aria-current="page">
					Current bar
				</TabBarLink>
				<TabBarLink href="#b" icon="i-mdi-inbox">
					Idle bar
				</TabBarLink>
			</TabBar>
		</div>
	);
}

function readColours(element: HTMLElement) {
	const pill = element.querySelector('[data-ms-slot$="-pill"]');
	return [
		getComputedStyle(element).color,
		pill ? getComputedStyle(pill).backgroundColor : '',
	];
}

export const SameColoursAsTheTabBar: Story = {
	tags: ['!dev', '!autodocs'],
	render: () => <RailBesideTabBar />,
	play: async ({ canvas }) => {
		const readLinkColours = (name: string) =>
			readColours(canvas.getByRole('link', { name }));
		await expect(['Current rail', 'Idle rail'].map(readLinkColours)).toEqual(
			['Current bar', 'Idle bar'].map(readLinkColours)
		);
		const railStyle = getComputedStyle(
			canvas.getByRole('navigation', { name: 'Rail' })
		);
		const barStyle = getComputedStyle(
			canvas.getByRole('navigation', { name: 'Bar' })
		);
		await expect(railStyle.backgroundColor).toBe(barStyle.backgroundColor);
		await expect(railStyle.borderRightColor).toBe(barStyle.borderTopColor);
		await expect(railStyle.borderRightWidth).toBe(barStyle.borderTopWidth);
	},
};

const TAKUMI_LIKE_HOOKS = {
	'--ms-nav-rail-width': '84px',
	'--ms-nav-rail-bg':
		'color-mix(in oklab, var(--ms-color-surface-overlay) 60%, transparent)',
	'--ms-nav-rail-backdrop-filter': 'blur(14px)',
	background:
		'linear-gradient(135deg, var(--ms-color-primary), var(--ms-color-success))',
} as CSSProperties;

/** An account button showing the user's avatar in the pill, next to a warning counter, on a narrower glass rail. */
export const AvatarButtonOnGlassRail: Story = {
	render: () => (
		<div style={TAKUMI_LIKE_HOOKS}>
			<div style={{ display: 'flex', height: TALL_HEIGHT }}>
				<NavRail
					aria-label="Primary"
					footer={
						<NavRailMenu
							avatar={<Avatar name="Sonny Dev" decorative size="xs" />}
							label="Account"
						>
							<MenuItem onClick={fn()}>Profile</MenuItem>
							<MenuItem onClick={fn()}>Sign out</MenuItem>
						</NavRailMenu>
					}
				>
					<NavRailLink
						href="#sort"
						icon="i-mdi-cards"
						aria-label="Sort, 7 to sort"
						badge={
							<Badge shape="count" size="xs" color="warning" variant="solid">
								7
							</Badge>
						}
					>
						Sort
					</NavRailLink>
				</NavRail>
			</div>
		</div>
	),
	play: async ({ canvas }) => {
		const rail = canvas.getByRole('navigation', { name: 'Primary' });
		await expect(rail.getBoundingClientRect().width).toBe(84);
		await expect(canvas.getByRole('button', { name: 'Account' })).toBeVisible();
	},
};

const OVERRIDDEN_HOOKS = {
	'--ms-nav-rail-width': '10rem',
	'--ms-nav-rail-bg': 'rgb(1, 2, 3)',
	'--ms-nav-rail-backdrop-filter': 'blur(3px)',
	'--ms-nav-rail-border-color': 'rgb(4, 5, 6)',
	'--ms-nav-rail-active-color': 'rgb(250, 251, 252)',
	'--ms-nav-rail-active-pill-bg': 'rgb(10, 11, 12)',
} as CSSProperties;

export const HooksApply: Story = {
	tags: ['!dev', '!autodocs'],
	render: () => (
		<div style={{ ...OVERRIDDEN_HOOKS, display: 'flex', gap: '2rem' }}>
			<NavRail aria-label="Rail">
				<NavRailLink href="#a" icon="i-mdi-home" aria-current="page">
					Current rail
				</NavRailLink>
			</NavRail>
			<TabBar aria-label="Bar">
				<TabBarLink href="#a" icon="i-mdi-home" aria-current="page">
					Current bar
				</TabBarLink>
			</TabBar>
		</div>
	),
	play: async ({ canvas }) => {
		const rail = canvas.getByRole('navigation', { name: 'Rail' });
		const style = getComputedStyle(rail);
		await expect(rail.getBoundingClientRect().width).toBe(160);
		await expect(style.backgroundColor).toBe('rgb(1, 2, 3)');
		await expect(style.backdropFilter).toBe('blur(3px)');
		await expect(style.borderRightColor).toBe('rgb(4, 5, 6)');
		await expect(
			readColours(canvas.getByRole('link', { name: 'Current rail' }))
		).toEqual(['rgb(250, 251, 252)', 'rgb(10, 11, 12)']);
		await expect(
			readColours(canvas.getByRole('link', { name: 'Current bar' }))
		).not.toContain('rgb(250, 251, 252)');
	},
};
