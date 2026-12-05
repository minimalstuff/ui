import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Badge } from '#components/badge/badge';
import { TabBar } from '#components/tab_bar/tab_bar';
import { TabBarButton } from '#components/tab_bar/tab_bar_button';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';
import { hoverElement, setViewport } from '#storybook/browser_page';
import { expectFocusOn } from '#storybook/play_helpers';

const NARROW_VIEWPORT_WIDTH = 320;
const NARROW_VIEWPORT_HEIGHT = 640;
const MINIMUM_LINK_HEIGHT_PX = 56;

function FiveLinks({ labels }: Readonly<{ labels: readonly string[] }>) {
	const icons = [
		'i-mdi-home',
		'i-mdi-magnify',
		'i-mdi-inbox',
		'i-mdi-bookshelf',
		'i-mdi-account',
	];
	const hrefs = ['/', '/search', '/inbox', '/library', '/profile'];

	return (
		<TabBar aria-label="Main">
			{labels.map((label, index) => (
				<TabBarLink
					key={label}
					href={hrefs[index] ?? `/more-${index}`}
					icon={icons[index] ?? 'i-mdi-circle'}
					aria-current={index === 0 ? 'page' : undefined}
				>
					{label}
				</TabBarLink>
			))}
		</TabBar>
	);
}

const SHORT_LABELS = ['Home', 'Search', 'Inbox', 'Library', 'Profile'];
const LONG_LABELS = [
	'Tableau de bord',
	'Notifications',
	'Messagerie',
	'Paramètres',
	'Bibliothèque',
];

const meta = {
	title: 'Components/TabBar',
	component: TabBar,
	parameters: { layout: 'fullscreen' },
	tags: ['autodocs'],
	argTypes: {
		unstyled: {
			control: 'boolean',
			description: 'Strip the surface, border and padding',
		},
		children: { control: false },
	},
	args: {
		'aria-label': 'Main',
		children: null,
	},
} satisfies Meta<typeof TabBar>;

export default meta;
type Story = StoryObj<typeof meta>;

function renderFiveLinks(labels: readonly string[]) {
	return () => <FiveLinks labels={labels} />;
}

export const Default: Story = {
	render: renderFiveLinks(SHORT_LABELS),
};

export const CurrentStaysBlueOnHover: Story = {
	tags: ['!dev', '!autodocs'],
	render: renderFiveLinks(SHORT_LABELS),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const current = canvas.getByRole('link', { name: 'Home' });
		const idle = canvas.getByRole('link', { name: 'Search' });
		const idleColor = getComputedStyle(idle).color;

		await hoverElement(current);
		const currentColor = getComputedStyle(current).color;
		await expect(currentColor).not.toBe(idleColor);

		await hoverElement(idle);
		await expect(getComputedStyle(idle).color).not.toBe(idleColor);
		await expect(getComputedStyle(current).color).toBe(currentColor);
	},
};

export const Dark: Story = {
	render: renderFiveLinks(SHORT_LABELS),
	globals: { theme: 'dark' },
};

export const LongFrenchLabelsOnNarrowScreen: Story = {
	render: renderFiveLinks(LONG_LABELS),
};

export const KeyboardFocus: Story = {
	tags: ['!dev', '!autodocs'],
	render: renderFiveLinks(SHORT_LABELS),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.tab();
		await expectFocusOn(canvas.getByRole('link', { name: 'Home' }));
		await userEvent.tab();
		const second = canvas.getByRole('link', { name: 'Search' });
		await expectFocusOn(second);
		await expect(getComputedStyle(second).outlineStyle).not.toBe('none');
	},
};

const SIX_LONG_WORDS = [
	'Home',
	'Search',
	'Inbox',
	'Recherche avancée',
	'Paramètres',
	'Notifications',
];

export const SixLinksWithLongWordsOnNarrowScreen: Story = {
	render: renderFiveLinks(SIX_LONG_WORDS),
};

export const CurrentLinkIsBold: Story = {
	...Default,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const current = canvas.getByRole('link', { name: 'Home' });
		await expect(current).toHaveAttribute('aria-current', 'page');
		await expect(getComputedStyle(current).fontWeight).toBe('600');
		await expect(current.getBoundingClientRect().height).toBeGreaterThanOrEqual(
			MINIMUM_LINK_HEIGHT_PX
		);
	},
};

export const LongFrenchLabelsFitTheNarrowScreen: Story = {
	...LongFrenchLabelsOnNarrowScreen,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const previousWidth = window.innerWidth;
		const previousHeight = window.innerHeight;
		await setViewport(NARROW_VIEWPORT_WIDTH, NARROW_VIEWPORT_HEIGHT);
		try {
			const root = canvasElement.ownerDocument.documentElement;
			await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
		} finally {
			await setViewport(previousWidth, previousHeight);
		}
	},
};

export const LongWordsStayInsideTheirColumn: Story = {
	...SixLinksWithLongWordsOnNarrowScreen,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const previousWidth = window.innerWidth;
		const previousHeight = window.innerHeight;
		await setViewport(NARROW_VIEWPORT_WIDTH, NARROW_VIEWPORT_HEIGHT);
		try {
			const links = within(canvasElement).getAllByRole('link');
			const overflowingSpans = links.flatMap((link) => {
				const linkBox = link.getBoundingClientRect();
				return [...link.querySelectorAll('span')].filter((span) => {
					const spanBox = span.getBoundingClientRect();
					return (
						spanBox.left < linkBox.left - 1 || spanBox.right > linkBox.right + 1
					);
				});
			});
			await expect(overflowingSpans).toHaveLength(0);
		} finally {
			await setViewport(previousWidth, previousHeight);
		}
	},
};

const GLASS_HOOKS = {
	'--ms-tab-bar-bg':
		'color-mix(in oklab, var(--ms-color-surface-overlay) 90%, transparent)',
	'--ms-tab-bar-backdrop-filter': 'blur(14px)',
} as CSSProperties;

function MixedBar({ isMoreOpen = false }: Readonly<{ isMoreOpen?: boolean }>) {
	return (
		<TabBar aria-label="Main">
			<TabBarLink
				href="/"
				icon="i-mdi-home"
				aria-current={isMoreOpen ? undefined : 'page'}
			>
				Home
			</TabBarLink>
			<TabBarButton icon="i-mdi-magnify" aria-expanded={false}>
				Search
			</TabBarButton>
			<TabBarLink
				href="/sort"
				icon="i-mdi-cards"
				aria-label="Sort, 12 to sort"
				badge={
					<Badge shape="count" size="xs" color="neutral">
						12
					</Badge>
				}
			>
				Sort
			</TabBarLink>
			<TabBarButton
				icon="i-mdi-dots-horizontal"
				aria-expanded={isMoreOpen}
				aria-label="More, 3 to review"
				badge={
					<Badge shape="count" size="xs" color="warning" variant="solid">
						3
					</Badge>
				}
			>
				More
			</TabBarButton>
		</TabBar>
	);
}

export const LinksButtonsAndCounts: Story = {
	render: () => <MixedBar />,
};

export const ExpandedButton: Story = {
	render: () => <MixedBar isMoreOpen />,
};

export const Glass: Story = {
	render: () => (
		<div style={GLASS_HOOKS}>
			<MixedBar />
		</div>
	),
};

export const ExpandedButtonLooksCurrent: Story = {
	...ExpandedButton,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvas }) => {
		const open = canvas.getByRole('button', { name: 'More, 3 to review' });
		const closed = canvas.getByRole('button', { name: 'Search' });
		await expect(getComputedStyle(open).fontWeight).toBe('600');
		await expect(getComputedStyle(open).color).not.toBe(
			getComputedStyle(closed).color
		);
		await expect(open.getBoundingClientRect().height).toBe(
			closed.getBoundingClientRect().height
		);
	},
};

export const LongLabelsStayOnOneLine: Story = {
	...LongFrenchLabelsOnNarrowScreen,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvas }) => {
		const previousWidth = window.innerWidth;
		const previousHeight = window.innerHeight;
		await setViewport(NARROW_VIEWPORT_WIDTH, NARROW_VIEWPORT_HEIGHT);
		try {
			const label = canvas.getByText('Notifications');
			await expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
			await expect(getComputedStyle(label).textOverflow).toBe('ellipsis');
			const heights = canvas
				.getAllByRole('link')
				.map((link) => link.getBoundingClientRect().height);
			await expect(new Set(heights).size).toBe(1);
		} finally {
			await setViewport(previousWidth, previousHeight);
		}
	},
};
