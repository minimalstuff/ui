import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ReactNode, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import {
	BottomSheet,
	type BottomSheetCloseReason,
	type BottomSheetProps,
} from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';
import { Combobox } from '#components/combobox/combobox';
import { Input } from '#components/input/input';
import { ModalFooter } from '#components/modal/modal_footer';
import {
	expectDialogCreatesNoContainingBlock,
	expectFocusOn,
	expectWithinViewport,
	getPortalScope,
	waitForDialogOpen,
	waitForRemoval,
} from '#storybook/play_helpers';

type BottomSheetTriggerProps = Omit<
	Extract<BottomSheetProps, { title: NonNullable<ReactNode> }>,
	'isOpen' | 'onClose'
>;

const TALL_SHEET_CLASS = '[--ms-sheet-height:76svh]';
const DRAG_STEP_COUNT = 5;
const DRAG_DISTANCE_PX = 400;
const DRAG_UP_DISTANCE_PX = 150;

function BottomSheetTrigger(props: Readonly<BottomSheetTriggerProps>) {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open sheet</Button>
			<BottomSheet
				{...props}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
			/>
		</>
	);
}
// Pins the name the "Show code" panel reconstructs from `component.name`;
// without it, production minification mangles `BottomSheetTrigger`.
BottomSheetTrigger.displayName = 'BottomSheet';

const COMMENTS_TITLE = 'Comments';
const SHARE_TITLE = 'Share';
const ADDRESS_TITLE = 'Edit address';

const CommentList = () => (
	<div className="space-y-3">
		{Array.from({ length: 12 }, (_, index) => (
			<p key={index} className="rounded-lg bg-gray-100 p-3 dark:bg-gray-800">
				Comment {index + 1}: thanks for the update, this looks good to me.
			</p>
		))}
	</div>
);

const Composer = (
	<Input
		aria-label="Comment"
		placeholder="Write a comment..."
		className="w-full"
	/>
);

const meta = {
	title: 'Components/BottomSheet',
	component: BottomSheetTrigger,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		height: {
			control: 'select',
			options: ['auto', 'fixed'],
			description:
				'`auto` fits the content, `fixed` uses `--ms-sheet-height` (default 85svh)',
		},
		radius: {
			control: 'select',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
			description: 'Border radius of the top corners',
		},
		expandable: {
			control: 'boolean',
			description: 'Adds a full-screen toggle to the header',
		},
		title: {
			control: 'text',
			description: 'Header title',
		},
	},
	args: {
		title: COMMENTS_TITLE,
		children: <CommentList />,
		footer: Composer,
		height: 'fixed',
		panelClassName: TALL_SHEET_CLASS,
	},
} satisfies Meta<typeof BottomSheetTrigger>;

export default meta;

type Story = StoryObj<typeof meta>;

async function openSheet(
	canvasElement: HTMLElement,
	title = COMMENTS_TITLE
): Promise<HTMLElement> {
	const canvas = within(canvasElement);
	const body = getPortalScope(canvasElement);
	await userEvent.click(canvas.getByRole('button', { name: 'Open sheet' }));
	const dialog = await body.findByRole('dialog', { name: title });
	await waitForDialogOpen(dialog);
	return dialog;
}

function getHandle(dialog: HTMLElement): HTMLElement {
	const handle = dialog.querySelector<HTMLElement>('[data-sheet-handle]');
	if (!handle) throw new Error('The sheet has no handle');
	return handle;
}

function createTouch(target: Element, clientY: number): Touch {
	return new Touch({ identifier: 1, target, clientX: 100, clientY });
}

function dispatchTouch(
	target: Element,
	type: 'touchstart' | 'touchmove' | 'touchend',
	clientY: number
): void {
	const touch = createTouch(target, clientY);
	const isEnd = type === 'touchend';
	target.dispatchEvent(
		new TouchEvent(type, {
			bubbles: true,
			cancelable: true,
			touches: isEnd ? [] : [touch],
			changedTouches: [touch],
		})
	);
}

export const Default: Story = {};

export const OpensWithoutContainingBlockAndEscapeReturnsFocus: Story = {
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, step }) => {
		const body = getPortalScope(canvasElement);
		const trigger = within(canvasElement).getByRole('button', {
			name: 'Open sheet',
		});

		await step(
			'opens named by its title, without a containing block',
			async () => {
				const dialog = await openSheet(canvasElement);
				await expectDialogCreatesNoContainingBlock(dialog);
			}
		);

		await step(
			'Escape closes it and returns focus to the trigger',
			async () => {
				await userEvent.keyboard('{Escape}');
				await waitForRemoval(() => body.queryByRole('dialog'));
				await expectFocusOn(trigger);
			}
		);
	},
};

export const ActionSheet: Story = {
	args: {
		title: SHARE_TITLE,
		height: 'auto',
		panelClassName: undefined,
		footer: undefined,
		children: (
			<div className="flex flex-col gap-2">
				<Button variant="outline" color="neutral">
					Copy link
				</Button>
				<Button variant="outline" color="neutral">
					Send by email
				</Button>
				<Button variant="outline" color="neutral">
					Download
				</Button>
			</div>
		),
	},
};

export const Expandable: Story = {
	args: { expandable: true },
};

export const ExpandButtonTogglesFullScreen: Story = {
	...Expandable,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const dialog = await openSheet(canvasElement);
		const body = getPortalScope(canvasElement);

		await userEvent.click(body.getByRole('button', { name: 'Full screen' }));
		await body.findByRole('button', { name: 'Exit full screen' });
		await expect(getHandleOrNull(dialog)).toBeNull();
	},
};

function getHandleOrNull(dialog: HTMLElement): HTMLElement | null {
	return dialog.querySelector<HTMLElement>('[data-sheet-handle]');
}

export const NotDismissible: Story = {
	args: { dismissible: false },
};

export const NotDismissibleBlocksEscape: Story = {
	...NotDismissible,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const body = getPortalScope(canvasElement);
		const dialog = await openSheet(canvasElement);

		await expect(getHandleOrNull(dialog)).toBeNull();
		await expect(
			body.queryByRole('button', { name: 'Close' })
		).not.toBeInTheDocument();
		await userEvent.keyboard('{Escape}');
		await expect(
			body.getByRole('dialog', { name: COMMENTS_TITLE })
		).toBeVisible();
	},
};

export const FormWithCombobox: Story = {
	args: {
		title: ADDRESS_TITLE,
		height: 'auto',
		panelClassName: undefined,
		footer: undefined,
		children: (
			<>
				<div className="space-y-4">
					<Combobox
						label="Country"
						options={[
							{ value: 'fr', label: 'France' },
							{ value: 'de', label: 'Germany' },
							{ value: 'es', label: 'Spain' },
						]}
					/>
					<Input label="Street" />
					<Input label="City" />
				</div>
				<ModalFooter>
					<Button size="sm">Save</Button>
				</ModalFooter>
			</>
		),
	},
};

export const ComboboxMenuPositionedInsideSheet: Story = {
	...FormWithCombobox,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const body = getPortalScope(canvasElement);
		const dialog = await openSheet(canvasElement, ADDRESS_TITLE);

		await expectFocusOn(body.getByRole('combobox', { name: 'Country' }));
		await userEvent.keyboard('{ArrowDown}');
		const listbox = await body.findByRole('listbox');
		await expect(dialog.contains(listbox)).toBe(true);
		await expectWithinViewport(listbox);
	},
};

export const Unstyled: Story = {
	args: {
		unstyled: true,
		expandable: true,
		panelClassName: `${TALL_SHEET_CLASS} bg-slate-900 text-slate-100 p-4`,
		backdropClassName: 'bg-fuchsia-950/70',
	},
};

export const Dark: Story = {
	globals: { theme: 'dark' },
};

async function dragHandleBy(
	handle: HTMLElement,
	distance: number
): Promise<void> {
	const { left, top, width, height } = handle.getBoundingClientRect();
	const clientX = left + width / 2;
	const startY = top + height / 2;
	const pointerSteps = Array.from({ length: DRAG_STEP_COUNT }, (_, index) => ({
		target: handle,
		coords: {
			clientX,
			clientY: startY + ((index + 1) * distance) / DRAG_STEP_COUNT,
		},
	}));

	await userEvent.pointer([
		{
			keys: '[MouseLeft>]',
			target: handle,
			coords: { clientX, clientY: startY },
		},
		...pointerSteps,
		{ keys: '[/MouseLeft]' },
	]);
}

export const DragHandleToClose: Story = {
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const body = getPortalScope(canvasElement);
		const dialog = await openSheet(canvasElement);

		await dragHandleBy(getHandle(dialog), DRAG_DISTANCE_PX);

		await waitForRemoval(() => body.queryByRole('dialog'));
	},
};

export const DragHandleUpToExpand: Story = {
	...Expandable,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const body = getPortalScope(canvasElement);
		const dialog = await openSheet(canvasElement);

		await dragHandleBy(getHandle(dialog), -DRAG_UP_DISTANCE_PX);

		await body.findByRole('button', { name: 'Exit full screen' });
		await expect(
			body.getByRole('dialog', { name: COMMENTS_TITLE })
		).toBeVisible();
	},
};

export const TouchDragToClose: Story = {
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const body = getPortalScope(canvasElement);
		const dialog = await openSheet(canvasElement);
		const target = within(dialog).getByRole('heading', {
			name: COMMENTS_TITLE,
		});
		const startY = target.getBoundingClientRect().top;

		dispatchTouch(target, 'touchstart', startY);
		for (let step = 1; step <= DRAG_STEP_COUNT; step += 1) {
			dispatchTouch(
				target,
				'touchmove',
				startY + (step * DRAG_DISTANCE_PX) / DRAG_STEP_COUNT
			);
		}
		dispatchTouch(target, 'touchend', startY + DRAG_DISTANCE_PX);

		await waitForRemoval(() => body.queryByRole('dialog'));
	},
};

const ACTIONS_LABEL = 'Media actions';
const CENTERING_TOLERANCE_PX = 2;

function HeaderlessSheetTrigger() {
	const [isOpen, setIsOpen] = useState(false);
	const [closeReason, setCloseReason] = useState<BottomSheetCloseReason>();

	const close = (reason: BottomSheetCloseReason) => {
		setCloseReason(reason);
		setIsOpen(false);
	};

	return (
		<div className="flex flex-col items-center gap-2">
			<Button onClick={() => setIsOpen(true)}>Open sheet</Button>
			<output className="text-sm">
				{closeReason ? `Closed by: ${closeReason}` : 'Not closed yet'}
			</output>
			<BottomSheet
				isOpen={isOpen}
				onClose={close}
				aria-label={ACTIONS_LABEL}
				handleLabel="Close the actions"
			>
				<div className="flex flex-col gap-2 pt-1">
					<p className="font-semibold">A title the content draws</p>
					<Button variant="outline" color="neutral">
						Add to list
					</Button>
					<Button variant="outline" color="neutral">
						Share
					</Button>
				</div>
			</BottomSheet>
		</div>
	);
}

export const WithoutHeader: Story = {
	render: () => <HeaderlessSheetTrigger />,
};

export const WithoutHeaderReportsCloseReason: Story = {
	...WithoutHeader,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);

		await step('a tap on the handle closes with handle', async () => {
			const dialog = await openSheet(canvasElement, ACTIONS_LABEL);
			await expect(within(dialog).queryByRole('heading')).toBeNull();
			await userEvent.click(
				within(dialog).getByRole('button', { name: 'Close the actions' })
			);
			await waitForRemoval(() => body.queryByRole('dialog'));
			await expect(canvas.getByRole('status')).toHaveTextContent(
				'Closed by: handle'
			);
		});

		await step('a drag on the handle closes once, with drag', async () => {
			const dialog = await openSheet(canvasElement, ACTIONS_LABEL);
			await dragHandleBy(getHandle(dialog), DRAG_DISTANCE_PX);
			await waitForRemoval(() => body.queryByRole('dialog'));
			await expect(canvas.getByRole('status')).toHaveTextContent(
				'Closed by: drag'
			);
		});
	},
};

export const WithoutHeaderDark: Story = {
	...WithoutHeader,
	globals: { theme: 'dark' },
};

const CENTERED_TITLE = 'Edit entry';

export const CenteredFromSmUp: Story = {
	render: () => (
		<BottomSheetTrigger
			title={CENTERED_TITLE}
			wideLayout="center"
			footer={<Button fullWidth>Save</Button>}
		>
			<Input label="Score" />
		</BottomSheetTrigger>
	),
};

export const CenteredFromSmUpDark: Story = {
	...CenteredFromSmUp,
	globals: { theme: 'dark', viewport: { value: 'tablet', isRotated: false } },
};

export const CenteredOnWideViewport: Story = {
	...CenteredFromSmUp,
	tags: ['!dev', '!autodocs'],
	globals: { viewport: { value: 'tablet', isRotated: false } },
	play: async ({ canvasElement }) => {
		const dialog = await openSheet(canvasElement, CENTERED_TITLE);
		await expect(getHandleOrNull(dialog)).toBeNull();
		await waitFor(async () => {
			const panel = dialog.getBoundingClientRect();
			await expect(
				Math.abs(panel.left - (window.innerWidth - panel.right))
			).toBeLessThan(CENTERING_TOLERANCE_PX);
			await expect(
				Math.abs(panel.top - (window.innerHeight - panel.bottom))
			).toBeLessThan(CENTERING_TOLERANCE_PX);
			await expect(panel.width).toBeLessThan(window.innerWidth);
		});
		await expect(getComputedStyle(dialog).borderBottomLeftRadius).not.toBe(
			'0px'
		);
	},
};

export const CenteredIsASheetOnPhone: Story = {
	...CenteredFromSmUp,
	tags: ['!dev', '!autodocs'],
	globals: { viewport: { value: 'mobile1', isRotated: false } },
	play: async ({ canvasElement }) => {
		const dialog = await openSheet(canvasElement, CENTERED_TITLE);
		await expect(getHandleOrNull(dialog)).not.toBeNull();
		await waitFor(async () => {
			const panel = dialog.getBoundingClientRect();
			await expect(panel.width).toBe(window.innerWidth);
			await expect(Math.round(panel.bottom)).toBe(window.innerHeight);
		});
		await expect(getComputedStyle(dialog).borderBottomLeftRadius).toBe('0px');
	},
};
