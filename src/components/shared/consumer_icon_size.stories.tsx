import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Alert } from '#components/alert/alert';
import { Button } from '#components/button/button';
import { Chip } from '#components/chip/chip';
import { IconButton } from '#components/icon_button/icon_button';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailLink } from '#components/nav_rail/nav_rail_link';
import { Notice } from '#components/notice/notice';
import { RadioOptions } from '#components/radio_options/radio_options';
import { SegmentedControl } from '#components/segmented_control/segmented_control';
import { TabBar } from '#components/tab_bar/tab_bar';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';
import { Tabs } from '#components/tabs/tabs';

const meta = {
	title: 'Foundations/Consumer icon size',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

const ICON = 'i-mdi-star';

function noop() {}

function Sample({
	name,
	size,
	children,
}: Readonly<{ name: string; size: number; children: ReactNode }>) {
	return (
		<div className="flex items-center gap-3" data-icon-size={size}>
			<span className="w-52 shrink-0 text-xs">
				{name} ({size} px)
			</span>
			<div>{children}</div>
		</div>
	);
}

function NavigationSamples() {
	return (
		<>
			<Sample name="TabBarLink" size={24}>
				<TabBar aria-label="Bottom">
					<TabBarLink href="#home" icon={ICON}>
						Home
					</TabBarLink>
				</TabBar>
			</Sample>
			<Sample name="NavRailLink" size={24}>
				<NavRail aria-label="Side">
					<NavRailLink href="#home" icon={ICON}>
						Home
					</NavRailLink>
				</NavRail>
			</Sample>
			<Sample name="Tabs md" size={16}>
				<Tabs items={[{ title: 'Home', icon: ICON, content: null }]} />
			</Sample>
		</>
	);
}

function ControlSamples() {
	return (
		<>
			<Sample name="Button md" size={16}>
				<Button startIcon={ICON}>Save</Button>
			</Sample>
			<Sample name="Button lg" size={20}>
				<Button size="lg" endIcon={ICON}>
					Save
				</Button>
			</Sample>
			<Sample name="IconButton xs" size={16}>
				<IconButton size="xs" icon={ICON} aria-label="Star xs" />
			</Sample>
			<Sample name="IconButton md" size={20}>
				<IconButton icon={ICON} aria-label="Star md" />
			</Sample>
			<Sample name="IconButton lg" size={24}>
				<IconButton size="lg" icon={ICON} aria-label="Star lg" />
			</Sample>
			<Sample name="IconButton, size set by the app" size={32}>
				<IconButton icon={`${ICON} h-8 w-8`} aria-label="Large star" />
			</Sample>
			<Sample name="Chip md" size={16}>
				<Chip icon={ICON} pressed={false} onClick={noop}>
					Action
				</Chip>
			</Sample>
			<Sample name="SegmentedControl md" size={16}>
				<SegmentedControl
					legend="View"
					value="grid"
					onChange={noop}
					options={[{ value: 'grid', label: 'Grid', icon: ICON }]}
				/>
			</Sample>
		</>
	);
}

function FeedbackSamples() {
	return (
		<>
			<Sample name="RadioOptions" size={16}>
				<RadioOptions
					label="Plan"
					value="free"
					onChange={noop}
					options={[{ value: 'free', label: 'Free', icon: ICON }]}
				/>
			</Sample>
			<Sample name="Alert" size={20}>
				<Alert icon={ICON}>Saved</Alert>
			</Sample>
			<Sample name="Notice" size={20}>
				<Notice icon={ICON}>Saved</Notice>
			</Sample>
			<Sample name="MenuItem" size={16}>
				<Menu trigger={<Button variant="outline">Open menu</Button>}>
					<MenuItem icon={ICON} onClick={noop}>
						Rename
					</MenuItem>
				</Menu>
			</Sample>
		</>
	);
}

function getRenderedSizes(icons: Iterable<Element>): string[] {
	return [...icons].map((icon) => {
		const sample = icon.closest('[data-icon-size]');
		const expected = sample?.getAttribute('data-icon-size') ?? '16';
		const { width, height } = getComputedStyle(icon);
		return `${expected}: ${width} x ${height}`;
	});
}

function toExpectedSize(rendered: string): string {
	const [expected] = rendered.split(':');
	return `${expected}: ${expected}px x ${expected}px`;
}

export const SizedByTheLibrary: Story = {
	render: () => (
		<div className="flex flex-col gap-3">
			<NavigationSamples />
			<ControlSamples />
			<FeedbackSamples />
		</div>
	),
	play: async ({ canvas, canvasElement }) => {
		await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }));
		await within(document.body).findByRole('menuitem', { name: 'Rename' });
		const icons = new Set([
			...canvasElement.querySelectorAll(`.${ICON}`),
			...document.body.querySelectorAll(`.${ICON}`),
		]);
		const rendered = getRenderedSizes(icons);
		await expect(rendered.length).toBeGreaterThanOrEqual(15);
		await expect(rendered).toEqual(rendered.map(toExpectedSize));
	},
};

const SVG_ICON = (
	<svg viewBox="0 0 24 24" fill="currentColor" data-svg-icon="">
		<path d="M12 2 15 9l7 .6-5.3 4.6L18.2 22 12 18.3 5.8 22l1.5-7.8L2 9.6 9 9z" />
	</svg>
);

function SvgSamples() {
	return (
		<>
			<Sample name="Button md" size={16}>
				<Button startIcon={SVG_ICON}>Save</Button>
			</Sample>
			<Sample name="IconButton md" size={20}>
				<IconButton icon={SVG_ICON} aria-label="Star md" />
			</Sample>
			<Sample name="Chip md" size={16}>
				<Chip icon={SVG_ICON} pressed={false} onClick={noop}>
					Action
				</Chip>
			</Sample>
			<Sample name="Alert" size={20}>
				<Alert icon={SVG_ICON}>Saved</Alert>
			</Sample>
			<Sample name="NavRailLink" size={24}>
				<NavRail aria-label="Side svg">
					<NavRailLink href="#home" icon={SVG_ICON}>
						Home
					</NavRailLink>
				</NavRail>
			</Sample>
		</>
	);
}

/** An element passed as `icon` gets the same size as an icon class, and screen readers skip it. */
export const SvgSizedByTheLibrary: Story = {
	render: () => (
		<div className="flex flex-col gap-3">
			<SvgSamples />
		</div>
	),
	play: async ({ canvasElement }) => {
		const svgs = [...canvasElement.querySelectorAll('svg[data-svg-icon]')];
		await expect(svgs).toHaveLength(5);
		const rendered = getRenderedSizes(svgs);
		await expect(rendered).toEqual(rendered.map(toExpectedSize));
		await expect(
			svgs.every((svg) => svg.closest('[aria-hidden="true"]') !== null)
		).toBe(true);
	},
};
