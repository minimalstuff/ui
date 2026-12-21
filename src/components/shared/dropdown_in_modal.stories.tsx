import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { Combobox } from '#components/combobox/combobox';
import { Input } from '#components/input/input';
import { Modal } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';
import { Select } from '#components/select/select';
import { Textarea } from '#components/textarea/textarea';
import { clickElement, pressTab, setViewport } from '#storybook/browser_page';
import {
	expectFocusOn,
	getPortalScope,
	waitForDialogOpen,
	waitPastModalExitAnimation,
} from '#storybook/play_helpers';

const PHONE_WIDTH = 390;
const PHONE_HEIGHT = 844;
const SHORT_PHONE_HEIGHT = 420;
const MIN_VISIBLE_OPTIONS = 3;
const EDGE_INSET = 3;
const SETTLE_MS = 150;
const BODY_SCROLL_STEP = 40;
const MAX_PANEL_FIELD_GAP = 10;
const EXTRA_FIELD_COUNT = 8;
const LAST_OPTION_POSITION = 8;
const DIALOG_NAME = 'Edit profile';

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

const meta = {
	title: 'Components/Shared/Dropdown in modal',
	component: SceneTrigger,
	parameters: { layout: 'fullscreen' },
	tags: ['!dev', '!autodocs'],
	args: { field: 'multi' },
} satisfies Meta<typeof SceneTrigger>;

export default meta;
type Story = StoryObj<typeof meta>;

function settle(): Promise<void> {
	return new Promise((resolve) => {
		setTimeout(resolve, SETTLE_MS);
	});
}

async function withViewport(
	width: number,
	height: number,
	run: () => Promise<void>
): Promise<void> {
	const previousWidth = window.innerWidth;
	const previousHeight = window.innerHeight;
	await setViewport(width, height);
	try {
		await run();
	} finally {
		await setViewport(previousWidth, previousHeight);
	}
}

async function openDialog(canvasElement: HTMLElement): Promise<HTMLElement> {
	await userEvent.click(
		within(canvasElement).getByRole('button', { name: 'Open modal' })
	);
	const dialog = await getPortalScope(canvasElement).findByRole('dialog', {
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
			return top >= listboxRect.top - 0.5 && bottom <= listboxRect.bottom + 0.5;
		});
}

async function expectHittable(element: HTMLElement): Promise<void> {
	const { left, top, width, height } = element.getBoundingClientRect();
	const centerX = left + width / 2;
	const probeYs = [
		top + EDGE_INSET,
		top + height / 2,
		top + height - EDGE_INSET,
	];
	for (const probeY of probeYs) {
		const hit = element.ownerDocument.elementFromPoint(centerX, probeY);
		// oxlint-disable-next-line no-await-in-loop -- the assertions are sequential and cheap
		await expect(
			element.contains(hit),
			`"${element.textContent}" is clipped or covered at y=${Math.round(probeY)}`
		).toBe(true);
	}
}

async function expectPanelInViewport(panel: HTMLElement): Promise<void> {
	const { left, right, top, bottom } = panel.getBoundingClientRect();
	await expect(left).toBeGreaterThanOrEqual(0);
	await expect(right).toBeLessThanOrEqual(window.innerWidth);
	await expect(top).toBeGreaterThanOrEqual(0);
	await expect(bottom).toBeLessThanOrEqual(window.innerHeight);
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
	await waitFor(async () => {
		await expectPanelInViewport(panel);
		const visibleOptions = getVisibleOptions(listbox);
		await expect(visibleOptions.length).toBeGreaterThanOrEqual(
			minVisibleOptions
		);
		const edgeOptions = [visibleOptions[0], visibleOptions.at(-1)];
		for (const element of [...extraElements, ...edgeOptions]) {
			// oxlint-disable-next-line no-await-in-loop -- sequential cheap assertions
			if (element) await expectHittable(element);
		}
	});
}

async function scrollListToEnd(listbox: HTMLElement): Promise<void> {
	listbox.scrollTop = listbox.scrollHeight;
	const endScrollTop = listbox.scrollTop;
	await expect(endScrollTop).toBeGreaterThan(0);
	await settle();
	await expect(listbox.scrollTop).toBeGreaterThanOrEqual(endScrollTop - 1);
}

function getLastOption(listbox: HTMLElement): HTMLElement {
	const lastOption = within(listbox).getByRole('option', { name: 'Peach' });
	if (lastOption.getAttribute('aria-posinset') !== String(LAST_OPTION_POSITION))
		throw new Error('expected Peach to be the eighth option');
	return lastOption;
}

async function expectDialogStillOpen(
	canvasElement: HTMLElement
): Promise<void> {
	await waitPastModalExitAnimation();
	await expect(
		getPortalScope(canvasElement).getByRole('dialog', { name: DIALOG_NAME })
	).toBeInTheDocument();
}

async function openMultiList(canvasElement: HTMLElement): Promise<{
	trigger: HTMLElement;
	listbox: HTMLElement;
	search: HTMLElement;
}> {
	const scope = getPortalScope(canvasElement);
	const trigger = scope.getByRole('combobox', { name: 'Fruits' });
	await scrollBodyToEnd(trigger);
	await clickElement(trigger);
	const listbox = await scope.findByRole('listbox');
	const search = scope.getByRole('combobox', { name: /search/i });
	return { trigger, listbox, search };
}

async function expectMultiComboboxWorks(
	canvasElement: HTMLElement,
	minVisibleOptions: number
): Promise<{ trigger: HTMLElement; listbox: HTMLElement }> {
	const { trigger, listbox, search } = await openMultiList(canvasElement);
	await expectListReachable(listbox, {
		minVisibleOptions,
		extraElements: [search],
	});

	const [firstOption] = getVisibleOptions(listbox);
	await clickElement(firstOption);
	await waitFor(async () => {
		await expect(firstOption).toHaveAttribute('aria-selected', 'true');
		await expect(trigger).toHaveTextContent(firstOption.textContent ?? '');
	});

	await scrollListToEnd(listbox);
	const lastOption = getLastOption(listbox);
	await expectHittable(lastOption);
	await clickElement(lastOption);
	await expect(lastOption).toHaveAttribute('aria-selected', 'true');
	listbox.scrollTop = 0;
	await expectDialogStillOpen(canvasElement);
	return { trigger, listbox };
}

/** A `MultiCombobox` at the bottom of a short modal on a phone: the list must not be clipped by the modal body. */
export const MultiComboboxAtTheBottom: Story = {
	play: async ({ canvasElement }) => {
		await withViewport(PHONE_WIDTH, PHONE_HEIGHT, async () => {
			await openDialog(canvasElement);
			await expectMultiComboboxWorks(canvasElement, MIN_VISIBLE_OPTIONS);
		});
	},
};

export const ComboboxAtTheBottom: Story = {
	args: { field: 'combobox' },
	play: async ({ canvasElement }) => {
		await withViewport(PHONE_WIDTH, PHONE_HEIGHT, async () => {
			await openDialog(canvasElement);
			const scope = getPortalScope(canvasElement);
			const input = scope.getByRole('combobox', { name: 'Fruit' });
			await scrollBodyToEnd(input);
			await clickElement(input);
			const listbox = await scope.findByRole('listbox');
			await expectListReachable(listbox, {
				minVisibleOptions: MIN_VISIBLE_OPTIONS,
			});

			await scrollListToEnd(listbox);
			const lastOption = getLastOption(listbox);
			await expectHittable(lastOption);
			await clickElement(lastOption);
			await waitFor(async () => {
				await expect(input).toHaveValue('Peach');
				await expect(scope.queryByRole('listbox')).not.toBeInTheDocument();
			});
			await expectDialogStillOpen(canvasElement);
		});
	},
};

/** `Select` is a native `<select>`: the browser draws its popup outside the DOM, so only the field itself and the selection can be checked. */
export const SelectAtTheBottom: Story = {
	args: { field: 'select' },
	play: async ({ canvasElement }) => {
		await withViewport(PHONE_WIDTH, PHONE_HEIGHT, async () => {
			await openDialog(canvasElement);
			const select = getPortalScope(canvasElement).getByRole('combobox', {
				name: 'Fruit',
			});
			const { top, bottom } = select.getBoundingClientRect();
			await expect(top).toBeGreaterThanOrEqual(0);
			await expect(bottom).toBeLessThanOrEqual(window.innerHeight);
			await expectHittable(select);

			await userEvent.selectOptions(select, 'peach');
			await expect(select).toHaveValue('peach');
			await expectDialogStillOpen(canvasElement);
		});
	},
};

function getGapBetween(panel: HTMLElement, field: HTMLElement): number {
	const panelRect = panel.getBoundingClientRect();
	const fieldRect = field.getBoundingClientRect();
	const isBelow = panelRect.top >= fieldRect.bottom - 1;
	return isBelow
		? panelRect.top - fieldRect.bottom
		: fieldRect.top - panelRect.bottom;
}

export const MultiComboboxInAScrollingBody: Story = {
	args: { extraFieldCount: EXTRA_FIELD_COUNT },
	play: async ({ canvasElement }) => {
		await withViewport(PHONE_WIDTH, PHONE_HEIGHT, async () => {
			await openDialog(canvasElement);
			const { trigger, listbox } = await expectMultiComboboxWorks(
				canvasElement,
				MIN_VISIBLE_OPTIONS
			);
			const panel = listbox.parentElement;
			if (!panel) throw new Error('expected the listbox to sit in a panel');

			requireScroller(trigger).scrollTop -= BODY_SCROLL_STEP;
			await settle();
			await waitFor(async () => {
				const gap = getGapBetween(panel, trigger);
				await expect(gap).toBeGreaterThanOrEqual(-1);
				await expect(gap).toBeLessThan(MAX_PANEL_FIELD_GAP);
			});
		});
	},
};

/**
 * Same checks inside a section that scrolls on its own, so the modal ends well above the screen bottom even when its body scrolls.
 * The axe colour contrast rule is off here: the list overflows the dialog box over the backdrop, and axe then reads the backdrop as the background of the first option (dark text on #666) although the list is opaque white, as `elementsFromPoint` shows.
 */
export const MultiComboboxInAScrollingSection: Story = {
	parameters: {
		a11y: {
			config: { rules: [{ id: 'color-contrast', enabled: false }] },
		},
	},
	args: { extraFieldCount: EXTRA_FIELD_COUNT, scrollingSectionHeight: 280 },
	play: MultiComboboxInAScrollingBody.play,
};

/** Escape closes only the list; Tab leaves the search field for the next control of the dialog and closes the list. */
export const KeyboardInTheModal: Story = {
	play: async ({ canvasElement }) => {
		await withViewport(PHONE_WIDTH, PHONE_HEIGHT, async () => {
			await openDialog(canvasElement);
			const scope = getPortalScope(canvasElement);
			const { trigger, listbox, search } = await openMultiList(canvasElement);

			await expect(trigger).toHaveAttribute('aria-controls', listbox.id);
			await expect(search).toHaveAttribute('aria-controls', listbox.id);
			await userEvent.keyboard('{ArrowDown}');
			await waitFor(async () => {
				const activeId = search.getAttribute('aria-activedescendant') ?? '';
				await expect(
					listbox.querySelector(`[id="${activeId}"]`)
				).not.toBeNull();
			});

			await userEvent.keyboard('{Escape}');
			await waitFor(async () => {
				await expect(scope.queryByRole('listbox')).not.toBeInTheDocument();
			});
			await expectFocusOn(trigger);
			await expectDialogStillOpen(canvasElement);

			await clickElement(trigger);
			const reopenedSearch = await scope.findByRole('combobox', {
				name: /search/i,
			});
			await expectFocusOn(reopenedSearch);
			await pressTab();
			await expectFocusOn(scope.getByRole('button', { name: 'Cancel' }));
			await waitFor(async () => {
				await expect(scope.queryByRole('listbox')).not.toBeInTheDocument();
			});
			await expectDialogStillOpen(canvasElement);
		});
	},
};

export const SmallRoom: Story = {
	play: async ({ canvasElement }) => {
		await withViewport(PHONE_WIDTH, SHORT_PHONE_HEIGHT, async () => {
			await openDialog(canvasElement);
			const { listbox } = await openMultiList(canvasElement);
			await expectListReachable(listbox, { minVisibleOptions: 1 });

			await scrollListToEnd(listbox);
			await expectHittable(getLastOption(listbox));
		});
	},
};

export const InsideATransformedAncestor: Story = {
	args: { isTransformed: true },
	play: async ({ canvasElement }) => {
		await withViewport(PHONE_WIDTH, PHONE_HEIGHT, async () => {
			await openDialog(canvasElement);
			await expectMultiComboboxWorks(canvasElement, 1);
		});
	},
};
