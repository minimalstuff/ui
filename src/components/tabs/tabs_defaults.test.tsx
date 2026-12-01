import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { Tabs } from '#components/tabs/tabs';
import { UIProvider } from '#components/ui_provider/ui_provider';

const ITEMS = [
	{ title: 'One', content: 'First' },
	{ title: 'Two', content: 'Second' },
];

describe('Tabs defaults', () => {
	test('should apply the Takumi list class from the provider', () => {
		render(
			<UIProvider
				components={{ Tabs: { tabListClassName: 'tab-list-scrollable' } }}
			>
				<Tabs items={ITEMS} aria-label="Sections" />
			</UIProvider>
		);

		expect(screen.getByRole('tablist')).toHaveClass('tab-list-scrollable');
	});

	test('should let an instance prop win over the provider', () => {
		render(
			<UIProvider components={{ Tabs: { variant: 'segmented' } }}>
				<Tabs items={ITEMS} aria-label="Sections" variant="line" />
			</UIProvider>
		);

		expect(screen.getByRole('tablist')).not.toHaveClass('ms-bg-neutral-soft');
	});

	test('should concatenate the class of the provider and of the instance', () => {
		render(
			<UIProvider components={{ Tabs: { tabListClassName: 'from-provider' } }}>
				<Tabs
					items={ITEMS}
					aria-label="Sections"
					tabListClassName="from-instance"
				/>
			</UIProvider>
		);

		expect(screen.getByRole('tablist')).toHaveClass(
			'from-provider',
			'from-instance'
		);
	});
});

describe('Tabs slots', () => {
	test('should keep the slots when the tabs are unstyled', () => {
		render(<Tabs items={ITEMS} aria-label="Sections" unstyled />);

		expect(screen.getByRole('tablist')).toHaveAttribute(
			'data-ms-slot',
			'tabs-list'
		);
		expect(screen.getAllByRole('tab')[0]).toHaveAttribute(
			'data-ms-slot',
			'tabs-tab'
		);
		expect(screen.getByRole('tabpanel')).toHaveAttribute(
			'data-ms-slot',
			'tabs-panel'
		);
	});
});
