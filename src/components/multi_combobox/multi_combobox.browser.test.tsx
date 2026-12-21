import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';

import { AccentInsensitiveExample } from '#components/multi_combobox/examples/accent_insensitive.example';
import { CappedExample } from '#components/multi_combobox/examples/capped.example';
import { FollowedByButtonExample } from '#components/multi_combobox/examples/followed_by_button.example';
import {
	FRUIT_OPTIONS,
	PAGE_NAVIGATION_OPTIONS,
	PAGE_NAVIGATION_OPTION_COUNT,
	THOUSANDS_OPTIONS,
	THOUSANDS_OPTION_COUNT,
} from '#components/multi_combobox/examples/multi_combobox_fixtures';
import { OptionLabelOverflowExample } from '#components/multi_combobox/examples/option_label_overflow.example';
import { ThousandsOfOptionsExample } from '#components/multi_combobox/examples/thousands_of_options.example';
import { WideDropdownExample } from '#components/multi_combobox/examples/wide_dropdown.example';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';
import { withViewport } from '#testing/browser_environment.ts';
import {
	expectActiveOptionInView,
	expectBoundedOptionCount,
	expectFocusOn,
	expectWindowedActiveOptionInView,
	findOptionAtPosition,
	getActiveOptionPosition,
	pressKeyUntilActivePosition,
} from '#testing/play_helpers.ts';

const THOUSANDS_PAGE_DOWN_PRESSES = 10;
const THOUSANDS_MAX_PAGE_UP_PRESSES = 15;
const LONG_LABEL_POSITION = 25;
const PAGE_NAVIGATION_MAX_PRESSES = 10;
const NARROW_VIEWPORT_WIDTH = 320;
const NARROW_VIEWPORT_HEIGHT = 640;
const VIEWPORT_GUTTER = 8;
const FIXED_FIELD_WIDTH_PX = 200;
const FIXED_FIELD_OFFSET_PX = 16;
const SHORT_VIEWPORT_HEIGHT = 480;
const FIELD_BOTTOM_OFFSET_PX = 56;
const FIELD_WIDTH_PX = 240;
const MIN_WIDTH_UTILITY_CSS = '.min-w-80{min-width:20rem}';

async function openCityListbox(): Promise<{
	combobox: HTMLElement;
	listbox: HTMLElement;
}> {
	await userEvent.click(screen.getByRole('combobox', { name: 'City' }));
	const combobox = await screen.findByRole('combobox', { name: /Search/ });
	const listbox = await screen.findByRole('listbox');
	return { combobox, listbox };
}

function expectOptionHit(option: HTMLElement): void {
	const { left, top, width, height } = option.getBoundingClientRect();
	const hit = document.elementFromPoint(left + width / 2, top + height / 2);
	expect(option.contains(hit)).toBe(true);
}

async function openFruitPanel(): Promise<{
	panel: HTMLElement;
	field: HTMLElement;
}> {
	const field = screen.getByRole('combobox', { name: 'Fruit' });
	await userEvent.click(field);
	const listbox = await screen.findByRole('listbox');
	const panel = listbox.parentElement;
	if (!panel) throw new Error('expected the listbox to sit in a panel');
	return { panel, field };
}

function renderAtTopRightOfViewport(content: ReactNode) {
	return render(
		<div
			style={{
				position: 'fixed',
				top: FIXED_FIELD_OFFSET_PX,
				right: FIXED_FIELD_OFFSET_PX,
				width: FIXED_FIELD_WIDTH_PX,
			}}
		>
			{content}
		</div>
	);
}

describe('MultiCombobox', () => {
	it('should select with the keyboard and clear the selection from the clear button when the trigger is tabbed to', async () => {
		render(
			<MultiCombobox
				label="Fruits"
				options={FRUIT_OPTIONS}
				placeholder="Select fruits..."
			/>
		);
		const trigger = screen.getByRole('combobox', { name: 'Fruits' });

		await userEvent.tab();
		await expectFocusOn(trigger);

		await userEvent.keyboard('{ArrowUp}');
		const searchInput = screen.getByRole('combobox', { name: /Search/ });
		const lastOption = screen.getByRole('option', { name: 'Mango' });
		expect(searchInput).toHaveAttribute('aria-activedescendant', lastOption.id);

		await userEvent.keyboard('{Enter}');
		expect(screen.getByRole('option', { name: 'Mango' })).toHaveAttribute(
			'aria-selected',
			'true'
		);

		await userEvent.keyboard('{Escape}');
		expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
		await expectFocusOn(trigger);
		expect(trigger).not.toHaveAttribute('aria-activedescendant');

		await userEvent.tab();
		await expectFocusOn(
			screen.getByRole('button', { name: 'Clear selection' })
		);

		await userEvent.keyboard('{Enter}');
		await expectFocusOn(trigger);
		expect(trigger).toHaveTextContent('Select fruits...');
	});

	it('should stop the selection at the cap and leave a disabled option inert when the user keeps selecting', async () => {
		render(<CappedExample />);
		const trigger = screen.getByRole('combobox', { name: 'Sort by' });

		await userEvent.tab();
		await expectFocusOn(trigger);

		await userEvent.keyboard('{ArrowDown}');
		const searchInput = screen.getByRole('combobox', { name: /Search/ });
		await expectFocusOn(searchInput);
		expect(searchInput).toHaveAccessibleDescription(
			'You can select up to 2 items'
		);
		const nameOption = screen.getByRole('option', { name: 'Name' });
		expect(searchInput).toHaveAttribute('aria-activedescendant', nameOption.id);

		await userEvent.keyboard('{Enter}');
		expect(screen.getByRole('option', { name: 'Name' })).toHaveAttribute(
			'aria-selected',
			'true'
		);

		await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
		expect(screen.getByRole('option', { name: 'Date' })).toHaveAttribute(
			'aria-selected',
			'true'
		);

		await userEvent.keyboard('{ArrowDown}');
		const dateDescOption = screen.getByRole('option', { name: 'Date (desc)' });
		expect(screen.getByRole('combobox', { name: /Search/ })).toHaveAttribute(
			'aria-activedescendant',
			dateDescOption.id
		);
		expect(dateDescOption).toHaveAttribute('aria-disabled', 'true');
		const dateDescStyle = getComputedStyle(dateDescOption);
		expect(dateDescStyle.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
		expect(dateDescStyle.outlineStyle).toBe('solid');

		await userEvent.keyboard('{Enter}');
		expect(screen.getByRole('option', { name: 'Date (desc)' })).toHaveAttribute(
			'aria-selected',
			'false'
		);

		await userEvent.tab();
		await expectFocusOn(screen.getByRole('button', { name: 'Clear' }));

		await userEvent.keyboard('{Enter}');
		await expectFocusOn(screen.getByRole('combobox', { name: /Search/ }));
		expect(screen.getByRole('option', { name: 'Name' })).toHaveAttribute(
			'aria-selected',
			'false'
		);
		expect(screen.getByRole('option', { name: 'Date' })).toHaveAttribute(
			'aria-selected',
			'false'
		);
	});

	it('should mark the trigger as required for assistive tech when it is required', () => {
		render(<MultiCombobox label="Fruits" options={FRUIT_OPTIONS} required />);

		expect(screen.getByRole('combobox')).toHaveAttribute(
			'aria-required',
			'true'
		);
	});

	it('should close the dropdown and move focus to the next button when Tab is pressed in the open list', async () => {
		render(<FollowedByButtonExample />);
		const trigger = screen.getByRole('combobox', { name: 'Fruits' });

		await userEvent.tab();
		await expectFocusOn(trigger);

		await userEvent.keyboard('{ArrowDown}');
		expect(trigger).toHaveAttribute('aria-expanded', 'true');

		await userEvent.tab();
		await expectFocusOn(screen.getByRole('button', { name: 'Next' }));
		expect(trigger).toHaveAttribute('aria-expanded', 'false');
	});

	it('should announce the no results message when the search matches nothing', async () => {
		render(<MultiCombobox label="Fruits" options={FRUIT_OPTIONS} />);

		await userEvent.click(screen.getByRole('combobox', { name: 'Fruits' }));
		const searchInput = screen.getByRole('combobox', { name: /Search/ });
		await userEvent.type(searchInput, 'zzz');

		await waitFor(() => {
			expect(screen.getByRole('status')).toHaveTextContent('No results found');
		});
	});

	it('should ignore accents when the filter ignores them', async () => {
		render(<AccentInsensitiveExample />);

		await userEvent.click(screen.getByRole('combobox', { name: 'Drink' }));
		await userEvent.type(
			screen.getByRole('combobox', { name: /Search/ }),
			'cafe'
		);

		expect(screen.getByRole('option', { name: 'Café' })).toBeVisible();
		expect(screen.getAllByRole('option')).toHaveLength(1);
	});

	it('should mount a bounded number of options and keep the active one in view when paging through thousands of options', async () => {
		render(<ThousandsOfOptionsExample />);
		const { combobox, listbox } = await openCityListbox();

		await expectBoundedOptionCount(listbox, 2);
		expect(findOptionAtPosition(listbox, 1)).toHaveAttribute(
			'aria-setsize',
			String(THOUSANDS_OPTION_COUNT)
		);

		await userEvent.keyboard('{ArrowDown}');
		for (let press = 0; press < THOUSANDS_PAGE_DOWN_PRESSES; press += 1) {
			// oxlint-disable-next-line no-await-in-loop -- each press builds on the previous position
			await userEvent.keyboard('{PageDown}');
			// oxlint-disable-next-line no-await-in-loop -- the position is checked after every press
			await expectWindowedActiveOptionInView(combobox, listbox);
		}
		expect(getActiveOptionPosition(combobox)).toBeGreaterThan(
			THOUSANDS_PAGE_DOWN_PRESSES
		);

		await pressKeyUntilActivePosition(
			combobox,
			'PageUp',
			1,
			THOUSANDS_MAX_PAGE_UP_PRESSES
		);
		await expectWindowedActiveOptionInView(combobox, listbox);
	});

	it('should wrap to the last option and keep the far active option mounted when the user presses ArrowUp on the first of thousands', async () => {
		render(<ThousandsOfOptionsExample />);
		const { combobox, listbox } = await openCityListbox();

		await userEvent.keyboard('{ArrowDown}{ArrowUp}');
		await waitFor(() => {
			expect(getActiveOptionPosition(combobox)).toBe(THOUSANDS_OPTION_COUNT);
		});
		await expectWindowedActiveOptionInView(combobox, listbox);

		for (const key of ['PageUp', 'PageUp', 'PageUp', 'ArrowDown', 'ArrowUp']) {
			// oxlint-disable-next-line no-await-in-loop -- each key builds on the previous position
			await userEvent.keyboard(`{${key}}`);
			// oxlint-disable-next-line no-await-in-loop -- the position is checked after every key
			await expectWindowedActiveOptionInView(combobox, listbox);
		}

		const farPosition = getActiveOptionPosition(combobox);
		listbox.scrollTop = 0;
		await waitFor(() => {
			const activeId = combobox.getAttribute('aria-activedescendant');
			const activeOption = activeId ? document.getElementById(activeId) : null;
			expect(activeOption).not.toBeNull();
			expect(activeOption).toHaveAttribute(
				'aria-posinset',
				String(farPosition)
			);
			expect(getComputedStyle(activeOption as Element).position).toBe(
				'absolute'
			);
		});
		await userEvent.keyboard('{ArrowDown}');
		await waitFor(() => {
			expect(getActiveOptionPosition(combobox)).toBe(farPosition + 1);
		});
		await expectWindowedActiveOptionInView(combobox, listbox);

		listbox.scrollTop = listbox.scrollHeight;
		await waitFor(() => {
			expect(
				findOptionAtPosition(listbox, THOUSANDS_OPTION_COUNT)
			).not.toBeNull();
		});
		await expectBoundedOptionCount(listbox);
	});

	it('should select and deselect the last of thousands of options when Enter is pressed twice', async () => {
		render(<ThousandsOfOptionsExample />);
		const { combobox, listbox } = await openCityListbox();

		await userEvent.keyboard('{ArrowUp}');
		await expectWindowedActiveOptionInView(combobox, listbox);
		await userEvent.keyboard('{Enter}');
		await waitFor(() => {
			expect(
				findOptionAtPosition(listbox, THOUSANDS_OPTION_COUNT)
			).toHaveAttribute('aria-selected', 'true');
		});

		await userEvent.keyboard('{Enter}');
		await waitFor(() => {
			expect(
				findOptionAtPosition(listbox, THOUSANDS_OPTION_COUNT)
			).toHaveAttribute('aria-selected', 'false');
		});
	});

	it('should mount a bounded number of options for a broad query and exactly the matches for a narrow one when filtering thousands', async () => {
		render(<ThousandsOfOptionsExample />);
		const { combobox, listbox } = await openCityListbox();

		await userEvent.type(combobox, '9');
		await expectBoundedOptionCount(listbox, 2);
		const firstOption = listbox.querySelector('[role="option"]');
		expect(Number(firstOption?.getAttribute('aria-setsize'))).toBeGreaterThan(
			100
		);

		await userEvent.clear(combobox);
		await userEvent.type(combobox, 'City 299');
		await waitFor(() => {
			expect(listbox.querySelectorAll('[role="option"]')).toHaveLength(11);
		});
	});

	it('should wrap the active long label and show it fully in view when the list has thousands of options', async () => {
		render(
			<div style={{ width: FIXED_FIELD_WIDTH_PX }}>
				<MultiCombobox
					label="City"
					options={THOUSANDS_OPTIONS}
					optionLabelOverflow="wrap-active"
				/>
			</div>
		);
		const { combobox, listbox } = await openCityListbox();

		await userEvent.keyboard(`{ArrowDown>${LONG_LABEL_POSITION}/}`);
		await waitFor(() => {
			expect(getActiveOptionPosition(combobox)).toBe(LONG_LABEL_POSITION);
		});
		await expectWindowedActiveOptionInView(combobox, listbox);
		const activeOption = findOptionAtPosition(listbox, LONG_LABEL_POSITION);
		const regularOption = findOptionAtPosition(
			listbox,
			LONG_LABEL_POSITION - 1
		);
		expect(activeOption?.getBoundingClientRect().height).toBeGreaterThan(
			regularOption?.getBoundingClientRect().height ?? 0
		);
	});

	it('should wrap only the active label and give the long inactive one a title when the labels overflow', async () => {
		render(<OptionLabelOverflowExample />);
		const { combobox, listbox } = await openCityListbox();
		await userEvent.keyboard('{ArrowDown}{ArrowDown}');

		await waitFor(() => {
			const [inactiveRow, activeRow] = within(listbox).getAllByRole('option');
			expect(activeRow.getBoundingClientRect().height).toBeGreaterThan(
				inactiveRow.getBoundingClientRect().height
			);
			expect(getActiveOptionPosition(combobox)).toBe(2);
		});

		const [longInactiveRow, , shortRow] =
			within(listbox).getAllByRole('option');
		await userEvent.hover(longInactiveRow);
		await waitFor(() => {
			expect(longInactiveRow).toHaveAttribute('title');
		});
		await userEvent.hover(shortRow);
		expect(shortRow).not.toHaveAttribute('title');

		for (const row of within(listbox).getAllByRole('option')) {
			expectOptionHit(row);
		}
	});

	it('should reach the last and the first option when the user pages down and up a long list', async () => {
		render(<MultiCombobox label="City" options={PAGE_NAVIGATION_OPTIONS} />);
		await userEvent.click(screen.getByRole('combobox', { name: 'City' }));
		const combobox = await screen.findByRole('combobox', { name: /Search/ });

		await pressKeyUntilActivePosition(
			combobox,
			'PageDown',
			PAGE_NAVIGATION_OPTION_COUNT,
			PAGE_NAVIGATION_MAX_PRESSES
		);
		await expectActiveOptionInView(combobox, screen.getByRole('listbox'));
		expect(getActiveOptionPosition(combobox)).toBe(
			PAGE_NAVIGATION_OPTION_COUNT
		);

		await pressKeyUntilActivePosition(
			combobox,
			'PageUp',
			1,
			PAGE_NAVIGATION_MAX_PRESSES
		);
		await expectActiveOptionInView(combobox, screen.getByRole('listbox'));
		expect(getActiveOptionPosition(combobox)).toBe(1);
	});

	it('should keep the dropdown in view and wider than the field when the dropdown class is wider', async () => {
		renderAtTopRightOfViewport(<WideDropdownExample />);
		const field = screen.getByRole('combobox', { name: 'Fruit' });

		await userEvent.click(field);
		const listbox = await screen.findByRole('listbox');
		const panel = listbox.parentElement;
		if (!panel) throw new Error('expected the listbox to sit in a panel');

		await waitFor(() => {
			const panelRect = panel.getBoundingClientRect();
			expect(panelRect.left).toBeGreaterThanOrEqual(0);
			expect(panelRect.right).toBeLessThanOrEqual(window.innerWidth);
			expect(panelRect.width).toBeGreaterThan(
				field.getBoundingClientRect().width
			);
		});
		expectOptionHit(screen.getAllByRole('option')[0]);
	});

	it('should keep the dropdown inside a narrow viewport when its minimum width is larger than the viewport', async () => {
		const previousWidth = window.innerWidth;
		const previousHeight = window.innerHeight;
		const consumerStyle = document.createElement('style');
		consumerStyle.textContent = MIN_WIDTH_UTILITY_CSS;
		document.head.append(consumerStyle);
		await page.viewport(NARROW_VIEWPORT_WIDTH, NARROW_VIEWPORT_HEIGHT);
		try {
			renderAtTopRightOfViewport(
				<MultiCombobox
					label="Fruit"
					options={FRUIT_OPTIONS}
					dropdownClassName="min-w-80"
				/>
			);

			await userEvent.click(screen.getByRole('combobox', { name: 'Fruit' }));
			const listbox = await screen.findByRole('listbox');
			const panel = listbox.parentElement;
			if (!panel) throw new Error('expected the listbox to sit in a panel');
			const root = document.documentElement;

			await waitFor(() => {
				const panelRect = panel.getBoundingClientRect();
				expect(panelRect.left).toBeGreaterThanOrEqual(VIEWPORT_GUTTER);
				expect(panelRect.right).toBeLessThanOrEqual(
					root.clientWidth - VIEWPORT_GUTTER
				);
				expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
			});
		} finally {
			consumerStyle.remove();
			await page.viewport(previousWidth, previousHeight);
		}
	});

	it('should open the dropdown upward when the field sits near the bottom of the viewport', async () => {
		await withViewport(
			{ width: NARROW_VIEWPORT_WIDTH, height: SHORT_VIEWPORT_HEIGHT },
			async () => {
				render(
					<div
						style={{
							position: 'fixed',
							bottom: FIELD_BOTTOM_OFFSET_PX,
							left: FIXED_FIELD_OFFSET_PX,
							width: FIELD_WIDTH_PX,
						}}
					>
						<MultiCombobox label="Fruit" options={FRUIT_OPTIONS} />
					</div>
				);

				const { panel, field } = await openFruitPanel();

				await waitFor(() => {
					const panelRect = panel.getBoundingClientRect();
					expect(panelRect.bottom).toBeLessThanOrEqual(
						field.getBoundingClientRect().top
					);
					expect(panelRect.top).toBeGreaterThanOrEqual(VIEWPORT_GUTTER);
				});
			}
		);
	});

	it('should keep the dropdown below the field when there is room under it', async () => {
		await withViewport(
			{ width: NARROW_VIEWPORT_WIDTH, height: NARROW_VIEWPORT_HEIGHT },
			async () => {
				render(
					<div
						style={{
							position: 'fixed',
							top: FIXED_FIELD_OFFSET_PX,
							left: FIXED_FIELD_OFFSET_PX,
							width: FIELD_WIDTH_PX,
						}}
					>
						<MultiCombobox label="Fruit" options={FRUIT_OPTIONS} />
					</div>
				);

				const { panel, field } = await openFruitPanel();

				await waitFor(() => {
					expect(panel.getBoundingClientRect().top).toBeGreaterThanOrEqual(
						field.getBoundingClientRect().bottom
					);
					expect(panel).not.toHaveStyle({ bottom: '100%' });
				});
			}
		);
	});
});
