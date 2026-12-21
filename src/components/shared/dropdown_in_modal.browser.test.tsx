import { render, screen, waitFor, within } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';

import { Button } from '#components/button/button';
import { Combobox } from '#components/combobox/combobox';
import { Input } from '#components/input/input';
import { Modal } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';
import { Select } from '#components/select/select';
import { Textarea } from '#components/textarea/textarea';
import { withViewport } from '#testing/browser_environment.ts';
import {
	expectFocusOn,
	waitForDialogOpen,
	waitPastModalExitAnimation,
} from '#testing/play_helpers.ts';

const PHONE_VIEWPORT = { width: 390, height: 844 };
const SHORT_PHONE_VIEWPORT = { width: 390, height: 420 };
const MIN_VISIBLE_OPTIONS = 3;
const EDGE_INSET = 3;
const SETTLE_MS = 150;
const BODY_SCROLL_STEP = 40;
const MAX_PANEL_FIELD_GAP = 10;
const EXTRA_FIELD_COUNT = 8;
const SCROLLING_SECTION_HEIGHT = 280;
const LAST_OPTION_POSITION = 8;
const DIALOG_NAME = 'Edit profile';
const FLOAT_TOLERANCE_PX = 0.5;

const OPTIONS = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'cherry', label: 'Cherry' },
	{ value: 'grape', label: 'Grape' },
	{ value: 'lemon', label: 'Lemon' },
	{ value: 'mango', label: 'Mango' },
	{ value: 'orange', label: 'Orange' },
	{ value: 'peach', label: 'Peach' },
];

type FieldKind = 'multi' | 'combobox' | 'select';

type SceneProps = {
	field: FieldKind;
	extraFieldCount?: number;
	isTransformed?: boolean;
	scrollingSectionHeight?: number;
};

function renderField(field: FieldKind): ReactNode {
	if (field === 'multi')
		return <MultiCombobox label="Fruits" options={OPTIONS} />;
	if (field === 'combobox') return <Combobox label="Fruit" options={OPTIONS} />;
	return <Select label="Fruit" options={OPTIONS} />;
}

function renderExtraFields(count: number): ReactNode[] {
	return Array.from({ length: count }, (_, index) => (
		<Input key={`extra-${index}`} label={`Extra ${index + 1}`} />
	));
}

function SceneForm({
	field,
	extraFieldCount = 0,
	isTransformed = false,
	scrollingSectionHeight,
}: Readonly<SceneProps>) {
	const form = (
		<div className="space-y-4">
			<Input label="Name" />
			{renderExtraFields(extraFieldCount)}
			<Textarea label="Bio" />
			{renderField(field)}
		</div>
	);
	const section =
		scrollingSectionHeight === undefined ? (
			form
		) : (
			<div style={{ maxHeight: scrollingSectionHeight, overflowY: 'auto' }}>
				{form}
			</div>
		);
	return (
		<>
			{isTransformed ? (
				<div style={{ transform: 'translateX(0)' }}>{section}</div>
			) : (
				section
			)}
			<ModalFooter>
				<Button variant="outline">Cancel</Button>
				<Button>Save</Button>
			</ModalFooter>
		</>
	);
}

function SceneTrigger(props: Readonly<SceneProps>) {
	const handleOpen = () => {
		void Modal.call({
			title: DIALOG_NAME,
			children: <SceneForm {...props} />,
		});
	};
	return <Button onClick={handleOpen}>Open modal</Button>;
}

function settle(): Promise<void> {
	return new Promise((resolve) => {
		setTimeout(resolve, SETTLE_MS);
	});
}

async function openDialog(props: Readonly<SceneProps>): Promise<HTMLElement> {
	render(
		<>
			<ModalProvider />
			<SceneTrigger {...props} />
		</>
	);
	await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
	const dialog = await within(document.body).findByRole('dialog', {
		name: DIALOG_NAME,
	});
	await waitForDialogOpen(dialog);
	return dialog;
}

function findScroller(element: HTMLElement): HTMLElement | null {
	for (
		let node: HTMLElement | null = element.parentElement;
		node;
		node = node.parentElement
	) {
		const { overflowY } = getComputedStyle(node);
		const isScrollable = overflowY === 'auto' || overflowY === 'scroll';
		if (isScrollable && node.scrollHeight > node.clientHeight) return node;
	}
	return null;
}

function requireScroller(element: HTMLElement): HTMLElement {
	const scroller = findScroller(element);
	if (!scroller) throw new Error('expected a scrolling ancestor');
	return scroller;
}

async function scrollBodyToEnd(trigger: HTMLElement): Promise<void> {
	const scroller = findScroller(trigger);
	if (!scroller) return;
	scroller.scrollTop = scroller.scrollHeight;
	await settle();
}

function getVisibleOptions(listbox: HTMLElement): HTMLElement[] {
	const listboxRect = listbox.getBoundingClientRect();
	return within(listbox)
		.getAllByRole('option')
		.filter((option) => {
			const { top, bottom } = option.getBoundingClientRect();
			return (
				top >= listboxRect.top - FLOAT_TOLERANCE_PX &&
				bottom <= listboxRect.bottom + FLOAT_TOLERANCE_PX
			);
		});
}

function expectHittable(element: HTMLElement): void {
	const { left, top, width, height } = element.getBoundingClientRect();
	const centerX = left + width / 2;
	const probeYs = [
		top + EDGE_INSET,
		top + height / 2,
		top + height - EDGE_INSET,
	];
	for (const probeY of probeYs) {
		const hit = element.ownerDocument.elementFromPoint(centerX, probeY);
		expect(
			element.contains(hit),
			`"${element.textContent}" is clipped or covered at y=${Math.round(probeY)}`
		).toBe(true);
	}
}

function expectPanelInViewport(panel: HTMLElement): void {
	const { left, right, top, bottom } = panel.getBoundingClientRect();
	expect(left).toBeGreaterThanOrEqual(0);
	expect(right).toBeLessThanOrEqual(window.innerWidth);
	expect(top).toBeGreaterThanOrEqual(0);
	expect(bottom).toBeLessThanOrEqual(window.innerHeight);
}

type ReachOptions = {
	minVisibleOptions: number;
	extraElements?: readonly HTMLElement[];
};

async function expectListReachable(
	listbox: HTMLElement,
	{ minVisibleOptions, extraElements = [] }: Readonly<ReachOptions>
): Promise<void> {
	const panel = listbox.parentElement;
	if (!panel) throw new Error('expected the listbox to sit in a panel');
	await waitFor(() => {
		expectPanelInViewport(panel);
		const visibleOptions = getVisibleOptions(listbox);
		expect(visibleOptions.length).toBeGreaterThanOrEqual(minVisibleOptions);
		const edgeOptions = [visibleOptions[0], visibleOptions.at(-1)];
		for (const element of [...extraElements, ...edgeOptions]) {
			if (element) expectHittable(element);
		}
	});
}

async function scrollListToEnd(listbox: HTMLElement): Promise<void> {
	listbox.scrollTop = listbox.scrollHeight;
	const endScrollTop = listbox.scrollTop;
	expect(endScrollTop).toBeGreaterThan(0);
	await settle();
	expect(listbox.scrollTop).toBeGreaterThanOrEqual(endScrollTop - 1);
}

function getLastOption(listbox: HTMLElement): HTMLElement {
	const lastOption = within(listbox).getByRole('option', { name: 'Peach' });
	if (lastOption.getAttribute('aria-posinset') !== String(LAST_OPTION_POSITION))
		throw new Error('expected Peach to be the eighth option');
	return lastOption;
}

async function expectDialogStillOpen(): Promise<void> {
	await waitPastModalExitAnimation();
	expect(
		within(document.body).getByRole('dialog', { name: DIALOG_NAME })
	).toBeInTheDocument();
}

async function openMultiList(): Promise<{
	trigger: HTMLElement;
	listbox: HTMLElement;
	search: HTMLElement;
}> {
	const scope = within(document.body);
	const trigger = scope.getByRole('combobox', { name: 'Fruits' });
	await scrollBodyToEnd(trigger);
	await userEvent.click(trigger);
	const listbox = await scope.findByRole('listbox');
	const search = scope.getByRole('combobox', { name: /search/i });
	return { trigger, listbox, search };
}

async function expectMultiComboboxWorks(
	minVisibleOptions: number
): Promise<{ trigger: HTMLElement; listbox: HTMLElement }> {
	const { trigger, listbox, search } = await openMultiList();
	await expectListReachable(listbox, {
		minVisibleOptions,
		extraElements: [search],
	});

	const [firstOption] = getVisibleOptions(listbox);
	await userEvent.click(firstOption);
	await waitFor(() => {
		expect(firstOption).toHaveAttribute('aria-selected', 'true');
		expect(trigger).toHaveTextContent(firstOption.textContent ?? '');
	});

	await scrollListToEnd(listbox);
	const lastOption = getLastOption(listbox);
	expectHittable(lastOption);
	await userEvent.click(lastOption);
	expect(lastOption).toHaveAttribute('aria-selected', 'true');
	listbox.scrollTop = 0;
	await expectDialogStillOpen();
	return { trigger, listbox };
}

function getGapBetween(panel: HTMLElement, field: HTMLElement): number {
	const panelRect = panel.getBoundingClientRect();
	const fieldRect = field.getBoundingClientRect();
	const isBelow = panelRect.top >= fieldRect.bottom - 1;
	return isBelow
		? panelRect.top - fieldRect.bottom
		: fieldRect.top - panelRect.bottom;
}

async function measureGapAfterScrollingTheBody(
	props: Readonly<SceneProps>
): Promise<number> {
	await openDialog(props);
	const { trigger, listbox } =
		await expectMultiComboboxWorks(MIN_VISIBLE_OPTIONS);
	const panel = listbox.parentElement;
	if (!panel) throw new Error('expected the listbox to sit in a panel');

	requireScroller(trigger).scrollTop -= BODY_SCROLL_STEP;
	await settle();
	await waitFor(() => {
		expect(getGapBetween(panel, trigger)).toBeLessThan(MAX_PANEL_FIELD_GAP);
	});
	return getGapBetween(panel, trigger);
}

describe('Dropdown in a modal', () => {
	it('should keep the list of a MultiCombobox at the bottom of a short modal from being clipped on a phone', async () => {
		await withViewport(PHONE_VIEWPORT, async () => {
			await openDialog({ field: 'multi' });

			const { trigger } = await expectMultiComboboxWorks(MIN_VISIBLE_OPTIONS);

			expect(trigger).toHaveTextContent('Peach');
		});
	});

	it('should keep the list of a Combobox at the bottom of a short modal from being clipped on a phone', async () => {
		await withViewport(PHONE_VIEWPORT, async () => {
			await openDialog({ field: 'combobox' });
			const scope = within(document.body);
			const input = scope.getByRole('combobox', { name: 'Fruit' });
			await scrollBodyToEnd(input);
			await userEvent.click(input);
			const listbox = await scope.findByRole('listbox');
			await expectListReachable(listbox, {
				minVisibleOptions: MIN_VISIBLE_OPTIONS,
			});

			await scrollListToEnd(listbox);
			const lastOption = getLastOption(listbox);
			expectHittable(lastOption);
			await userEvent.click(lastOption);

			await waitFor(() => {
				expect(input).toHaveValue('Peach');
				expect(scope.queryByRole('listbox')).not.toBeInTheDocument();
			});
			await expectDialogStillOpen();
		});
	});

	it('should keep a Select at the bottom of a short modal on screen and let it select an option on a phone', async () => {
		await withViewport(PHONE_VIEWPORT, async () => {
			await openDialog({ field: 'select' });
			const select = within(document.body).getByRole('combobox', {
				name: 'Fruit',
			});
			const { top, bottom } = select.getBoundingClientRect();
			expect(top).toBeGreaterThanOrEqual(0);
			expect(bottom).toBeLessThanOrEqual(window.innerHeight);
			expectHittable(select);

			await userEvent.selectOptions(select, 'peach');

			expect(select).toHaveValue('peach');
			await expectDialogStillOpen();
		});
	});

	it('should keep the list of a MultiCombobox next to its field when the body of the modal scrolls', async () => {
		await withViewport(PHONE_VIEWPORT, async () => {
			const gap = await measureGapAfterScrollingTheBody({
				field: 'multi',
				extraFieldCount: EXTRA_FIELD_COUNT,
			});

			expect(gap).toBeGreaterThanOrEqual(-1);
			expect(gap).toBeLessThan(MAX_PANEL_FIELD_GAP);
		});
	});

	it('should keep the list of a MultiCombobox next to its field when a section of the modal scrolls on its own', async () => {
		await withViewport(PHONE_VIEWPORT, async () => {
			const gap = await measureGapAfterScrollingTheBody({
				field: 'multi',
				extraFieldCount: EXTRA_FIELD_COUNT,
				scrollingSectionHeight: SCROLLING_SECTION_HEIGHT,
			});

			expect(gap).toBeGreaterThanOrEqual(-1);
			expect(gap).toBeLessThan(MAX_PANEL_FIELD_GAP);
		});
	});

	it('should close only the list on Escape and leave the search field for the next control on Tab', async () => {
		await withViewport(PHONE_VIEWPORT, async () => {
			await openDialog({ field: 'multi' });
			const scope = within(document.body);
			const { trigger, listbox, search } = await openMultiList();

			expect(trigger).toHaveAttribute('aria-controls', listbox.id);
			expect(search).toHaveAttribute('aria-controls', listbox.id);
			await userEvent.keyboard('{ArrowDown}');
			await waitFor(() => {
				const activeId = search.getAttribute('aria-activedescendant') ?? '';
				expect(listbox.querySelector(`[id="${activeId}"]`)).not.toBeNull();
			});

			await userEvent.keyboard('{Escape}');
			await waitFor(() => {
				expect(scope.queryByRole('listbox')).not.toBeInTheDocument();
			});
			await expectFocusOn(trigger);
			await expectDialogStillOpen();

			await userEvent.click(trigger);
			const reopenedSearch = await scope.findByRole('combobox', {
				name: /search/i,
			});
			await expectFocusOn(reopenedSearch);
			await userEvent.tab();
			await expectFocusOn(scope.getByRole('button', { name: 'Cancel' }));
			await waitFor(() => {
				expect(scope.queryByRole('listbox')).not.toBeInTheDocument();
			});
			await expectDialogStillOpen();
		});
	});

	it('should keep one option reachable when the screen leaves little room', async () => {
		await withViewport(SHORT_PHONE_VIEWPORT, async () => {
			await openDialog({ field: 'multi' });
			const { listbox } = await openMultiList();
			await expectListReachable(listbox, { minVisibleOptions: 1 });

			await scrollListToEnd(listbox);
			const lastOption = getLastOption(listbox);
			expectHittable(lastOption);

			expect(lastOption).toBeVisible();
		});
	});

	it('should keep the list of a MultiCombobox usable inside a transformed ancestor', async () => {
		await withViewport(PHONE_VIEWPORT, async () => {
			await openDialog({ field: 'multi', isTransformed: true });

			const { trigger } = await expectMultiComboboxWorks(1);

			expect(trigger).toHaveTextContent('Peach');
		});
	});
});
