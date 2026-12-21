import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { CustomHooksExample } from '#components/tabs/examples/custom_hooks.example';
import { KeepMountedExample } from '#components/tabs/examples/keep_mounted.example';
import { VerticalScrollExample } from '#components/tabs/examples/vertical_scroll.example';
import { Tabs } from '#components/tabs/tabs';
import { expectFocusOn, resolveColorToken } from '#testing/play_helpers.ts';

const CUSTOM_MIN_HEIGHT_PX = 48;

const ITEMS = [
	{ title: 'Tab 1', content: 'Content for tab 1.' },
	{ title: 'Tab 2', content: 'Content for tab 2.' },
	{ title: 'Tab 3', content: 'Content for tab 3.' },
];

const ITEMS_WITH_DISABLED_SECOND = [
	{ title: 'Active', content: 'This tab is active.' },
	{ title: 'Disabled', content: 'You cannot select this tab.', disabled: true },
	{ title: 'Another', content: 'Another tab content.' },
];

async function expectTabSelectedAndFocused(name: string): Promise<void> {
	const tab = screen.getByRole('tab', { name });
	await expectFocusOn(tab);
	expect(tab).toHaveAttribute('aria-selected', 'true');
}

describe('Tabs', () => {
	it('should select and focus tabs with the arrow, End and Home keys and move into the panel on Tab', async () => {
		render(<Tabs items={ITEMS} />);

		await userEvent.tab();
		await expectTabSelectedAndFocused('Tab 1');

		await userEvent.keyboard('{ArrowRight}');
		await expectTabSelectedAndFocused('Tab 2');
		expect(screen.getByRole('tabpanel', { name: 'Tab 2' })).toBeInTheDocument();

		await userEvent.keyboard('{End}');
		await expectTabSelectedAndFocused('Tab 3');

		await userEvent.keyboard('{Home}');
		await expectTabSelectedAndFocused('Tab 1');

		await userEvent.tab();
		const panel = screen.getByRole('tabpanel', { name: 'Tab 1' });
		await expectFocusOn(panel);
		expect(getComputedStyle(panel).outlineStyle).not.toBe('none');
	});

	it('should focus the first enabled tab when the default index is a disabled tab', async () => {
		render(<Tabs items={ITEMS_WITH_DISABLED_SECOND} defaultIndex={1} />);

		await userEvent.tab();

		const active = screen.getByRole('tab', { name: 'Active' });
		await expectFocusOn(active);
		expect(active).toHaveFocus();
	});

	it('should move with ArrowUp and ArrowDown and ignore ArrowRight when it is vertical', async () => {
		render(<VerticalScrollExample />);

		await userEvent.tab();
		await userEvent.keyboard('{ArrowDown}');
		await expectTabSelectedAndFocused('Section 2');

		await userEvent.keyboard('{ArrowUp}');
		await expectTabSelectedAndFocused('Section 1');

		await userEvent.keyboard('{ArrowRight}');
		const first = screen.getByRole('tab', { name: 'Section 1' });
		await expectFocusOn(first);
		expect(first).toHaveFocus();
	});

	it('should keep typed values across tab switches when panels are kept mounted', async () => {
		render(<KeepMountedExample />);

		await userEvent.type(screen.getByLabelText('Name'), 'Ada');
		await userEvent.click(screen.getByRole('tab', { name: 'Network' }));
		await userEvent.click(screen.getByRole('tab', { name: 'Profile' }));

		expect(screen.getByLabelText('Name')).toHaveValue('Ada');
	});

	it('should restyle the tabs from the custom hooks', () => {
		const { container } = render(<CustomHooksExample />);
		const active = screen.getByRole('tab', { name: /Watching/ });
		const idle = screen.getByRole('tab', { name: /Completed/ });
		const icon = active.querySelector('[data-ms-slot="tabs-icon"]');
		const indicator = container.querySelector(
			'[data-ms-slot="tabs-indicator"]'
		);
		if (!icon || !indicator) throw new Error('Missing tab icon or indicator.');
		const activeColor = resolveColorToken('success-ink');

		expect(getComputedStyle(active).color).toBe(activeColor);
		expect(getComputedStyle(icon).color).toBe(activeColor);
		expect(getComputedStyle(idle).color).toBe(resolveColorToken('ink-muted'));
		expect(getComputedStyle(indicator).backgroundColor).toBe(
			resolveColorToken('warning')
		);
		expect(idle.getBoundingClientRect().height).toBe(CUSTOM_MIN_HEIGHT_PX);
	});
});
