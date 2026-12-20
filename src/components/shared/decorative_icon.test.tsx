import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { Alert } from '#components/alert/alert';
import { Button } from '#components/button/button';
import { Chip } from '#components/chip/chip';
import { IconButton } from '#components/icon_button/icon_button';
import { NavRailLink } from '#components/nav_rail/nav_rail_link';
import { Notice } from '#components/notice/notice';
import { DecorativeIcon } from '#components/shared/decorative_icon';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';

const SVG_ICON = (
	<svg data-testid="svg" viewBox="0 0 24 24">
		<path d="M0 0h24v24H0z" />
	</svg>
);

function findIconBox(): HTMLElement {
	const box = screen.getByTestId('svg').parentElement;
	if (box === null) throw new Error('The svg has no box.');
	return box;
}

describe('DecorativeIcon', () => {
	test('should draw an icon class on the element itself, hidden from screen readers', () => {
		const { container } = render(
			<DecorativeIcon
				icon="i-mdi-home"
				className="ms-icon-size-4"
				slot="button-icon"
			/>
		);

		expect(container.firstChild).toHaveClass('i-mdi-home', 'ms-icon-size-4');
		expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
	});

	test('should wrap an element in a box of the size the owner asks, hidden from screen readers', () => {
		render(
			<DecorativeIcon
				icon={SVG_ICON}
				className="ms-icon-size-4"
				slot="button-icon"
			/>
		);

		expect(findIconBox()).toHaveClass('ms-icon-element', 'ms-icon-size-4');
		expect(findIconBox()).toHaveAttribute('aria-hidden', 'true');
	});
});

describe('icon given as an element', () => {
	test('should be hidden and sized in a Button', () => {
		render(<Button startIcon={SVG_ICON}>Save</Button>);

		expect(findIconBox()).toHaveAttribute('aria-hidden', 'true');
		expect(findIconBox()).toHaveClass('ms-icon-element');
		expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
	});

	test('should be hidden and sized in an IconButton, named by its label', () => {
		render(<IconButton icon={SVG_ICON} aria-label="Home" />);

		expect(findIconBox()).toHaveAttribute('aria-hidden', 'true');
		expect(findIconBox()).toHaveClass('ms-icon-element');
		expect(screen.getByRole('button', { name: 'Home' })).toBeInTheDocument();
	});

	test('should be hidden and sized in a Chip', () => {
		render(
			<Chip pressed={false} icon={SVG_ICON}>
				Tag
			</Chip>
		);

		expect(findIconBox()).toHaveAttribute('aria-hidden', 'true');
		expect(findIconBox()).toHaveClass('ms-icon-element');
	});

	test('should be hidden and sized in an Alert', () => {
		render(<Alert icon={SVG_ICON}>Heads up</Alert>);

		expect(findIconBox()).toHaveAttribute('aria-hidden', 'true');
		expect(findIconBox()).toHaveClass('ms-icon-element');
	});

	test('should be hidden and sized in a Notice', () => {
		render(<Notice icon={SVG_ICON}>Heads up</Notice>);

		expect(findIconBox()).toHaveAttribute('aria-hidden', 'true');
		expect(findIconBox()).toHaveClass('ms-icon-element');
	});

	test('should be hidden and sized in a NavRailLink', () => {
		render(
			<NavRailLink href="/" icon={SVG_ICON}>
				Home
			</NavRailLink>
		);

		expect(findIconBox()).toHaveAttribute('aria-hidden', 'true');
		expect(findIconBox()).toHaveClass('ms-icon-element');
	});

	test('should be hidden and sized in a TabBarLink', () => {
		render(
			<TabBarLink href="/" icon={SVG_ICON}>
				Home
			</TabBarLink>
		);

		expect(findIconBox()).toHaveAttribute('aria-hidden', 'true');
		expect(findIconBox()).toHaveClass('ms-icon-element');
	});

	test('should have no accessibility violations in a Button and an IconButton', async () => {
		const { container } = render(
			<>
				<Button startIcon={SVG_ICON}>Save</Button>
				<IconButton icon={SVG_ICON} aria-label="Home" />
			</>
		);

		expect(await axe(container)).toHaveNoViolations();
	});
});
