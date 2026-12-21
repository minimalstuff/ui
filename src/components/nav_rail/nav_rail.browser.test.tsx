import { render, screen, waitFor, within } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';

import {
	AvatarButtonOnGlassRailExample,
	NARROW_RAIL_WIDTH_PX,
} from '#components/nav_rail/examples/avatar_button_on_glass_rail.example';
import { FullRailExample } from '#components/nav_rail/examples/full_rail.example';
import { ScrollsWhenTooShortExample } from '#components/nav_rail/examples/scrolls_when_too_short.example';
import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailLink } from '#components/nav_rail/nav_rail_link';
import { TabBar } from '#components/tab_bar/tab_bar';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';
import { expectFocusOn } from '#testing/play_helpers.ts';

const DEFAULT_WIDTH_PX = 88;
const SEMIBOLD_FONT_WEIGHT = '600';
const OVERRIDDEN_WIDTH_PX = 160;

const OVERRIDDEN_HOOKS = {
	'--ms-nav-rail-width': '10rem',
	'--ms-nav-rail-bg': 'rgb(1, 2, 3)',
	'--ms-nav-rail-backdrop-filter': 'blur(3px)',
	'--ms-nav-rail-border-color': 'rgb(4, 5, 6)',
	'--ms-nav-rail-active-color': 'rgb(250, 251, 252)',
	'--ms-nav-rail-active-pill-bg': 'rgb(10, 11, 12)',
} as CSSProperties;

function readColours(element: HTMLElement): string[] {
	const pill = element.querySelector('[data-ms-slot$="-pill"]');
	return [
		getComputedStyle(element).color,
		pill ? getComputedStyle(pill).backgroundColor : '',
	];
}

function RailBesideTabBar() {
	return (
		<div className="flex items-start gap-8">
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

describe('NavRail', () => {
	it('should pin the footer to the bottom of a rail as wide as the default width', () => {
		render(<FullRailExample />);

		const rail = screen.getByRole('navigation', { name: 'Primary, full' });
		const footer = screen.getAllByRole('list')[1];
		const railBox = rail.getBoundingClientRect();

		expect(railBox.width).toBe(DEFAULT_WIDTH_PX);
		expect(
			railBox.bottom - (footer?.getBoundingClientRect().bottom ?? 0)
		).toBeCloseTo(Number.parseFloat(getComputedStyle(rail).paddingBottom), 0);
	});

	it('should fit a bold label in the default width and ellipsize a long one', () => {
		render(<FullRailExample />);

		const label = screen.getByText('Recherche');
		const long = screen.getByText('Propositions de listes');

		expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth);
		expect(long.scrollWidth).toBeGreaterThan(long.clientWidth);
		expect(getComputedStyle(long).textOverflow).toBe('ellipsis');
	});

	it('should scroll to the footer when the rail is shorter than its content', () => {
		render(<ScrollsWhenTooShortExample />);

		const rail = screen.getByRole('navigation', { name: 'Primary, short' });
		const account = screen.getByRole('button', { name: 'Account' });
		account.focus();

		expect(rail.scrollHeight).toBeGreaterThan(rail.clientHeight);
		expect(rail.scrollWidth).toBeLessThanOrEqual(rail.clientWidth);
		expect(account.getBoundingClientRect().bottom).toBeLessThanOrEqual(
			rail.getBoundingClientRect().bottom
		);
	});

	it('should outline and embolden the focused current link when Tab is pressed', async () => {
		render(<FullRailExample />);

		await userEvent.tab();
		await userEvent.tab();

		const home = screen.getByRole('link', { name: 'Home' });
		await expectFocusOn(home);
		expect(getComputedStyle(home).outlineStyle).not.toBe('none');
		expect(getComputedStyle(home).fontWeight).toBe(SEMIBOLD_FONT_WEIGHT);
	});

	it('should give focus back to the footer menu button when its menu is closed with Escape', async () => {
		render(<FullRailExample />);
		const trigger = screen.getByRole('button', { name: 'Account' });

		await userEvent.click(trigger);
		const body = within(document.body);
		await waitFor(() =>
			expect(body.getByRole('menuitem', { name: 'Sign out' })).toBeVisible()
		);
		await userEvent.keyboard('{Escape}');

		await waitFor(() => expectFocusOn(trigger));
	});

	it('should draw the rail with the same colours and border as the tab bar', () => {
		render(<RailBesideTabBar />);

		const readLinkColours = (name: string) =>
			readColours(screen.getByRole('link', { name }));
		const railStyle = getComputedStyle(
			screen.getByRole('navigation', { name: 'Rail' })
		);
		const barStyle = getComputedStyle(
			screen.getByRole('navigation', { name: 'Bar' })
		);

		expect(['Current rail', 'Idle rail'].map(readLinkColours)).toEqual(
			['Current bar', 'Idle bar'].map(readLinkColours)
		);
		expect(railStyle.backgroundColor).toBe(barStyle.backgroundColor);
		expect(railStyle.borderRightColor).toBe(barStyle.borderTopColor);
		expect(railStyle.borderRightWidth).toBe(barStyle.borderTopWidth);
	});

	it('should narrow the rail and keep the avatar account button visible with the width hook', () => {
		render(<AvatarButtonOnGlassRailExample />);

		const rail = screen.getByRole('navigation', {
			name: 'Primary, glass avatar',
		});

		expect(rail.getBoundingClientRect().width).toBe(NARROW_RAIL_WIDTH_PX);
		expect(screen.getByRole('button', { name: 'Account' })).toBeVisible();
	});

	it('should apply the custom property hooks to the rail only', () => {
		render(
			<div className="flex gap-8" style={OVERRIDDEN_HOOKS}>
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
		);

		const rail = screen.getByRole('navigation', { name: 'Rail' });
		const style = getComputedStyle(rail);

		expect(rail.getBoundingClientRect().width).toBe(OVERRIDDEN_WIDTH_PX);
		expect(style.backgroundColor).toBe('rgb(1, 2, 3)');
		expect(style.backdropFilter).toBe('blur(3px)');
		expect(style.borderRightColor).toBe('rgb(4, 5, 6)');
		expect(
			readColours(screen.getByRole('link', { name: 'Current rail' }))
		).toEqual(['rgb(250, 251, 252)', 'rgb(10, 11, 12)']);
		expect(
			readColours(screen.getByRole('link', { name: 'Current bar' }))
		).not.toContain('rgb(250, 251, 252)');
	});
});
