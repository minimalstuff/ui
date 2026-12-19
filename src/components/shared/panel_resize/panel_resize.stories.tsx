import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Drawer } from '#components/drawer/drawer';
import type { PanelSide } from '#components/shared/panel_resize/panel_side';
import { SidePanel } from '#components/side_panel/side_panel';
import {
	clickElement,
	doubleClickElement,
	dragElementTo,
	setViewport,
} from '#storybook/browser_page';
import { getPortalScope, waitForDialogOpen } from '#storybook/play_helpers';

const DEFAULT_WIDTH_PX = 420;
const MIN_WIDTH_PX = 280;
const MAX_WIDTH_PX = 720;
/** Longer than the delay a click on the grip waits for a second one. */
const PAST_CLICK_DELAY_MS = 400;
const DRAG_PX = 100;
/** A point of the handle away from the grip, which sits at mid-height. */
const ON_THE_LINE = { x: 6, y: 40 };

type DemoProps = {
	side?: PanelSide;
	initialWidth?: number;
	isResizable?: boolean;
	onWidthChange: (width: number | undefined) => void;
};

function useStoredWidth({ initialWidth, onWidthChange }: Readonly<DemoProps>) {
	const [width, setWidth] = useState(initialWidth);
	const storeWidth = (nextWidth: number | undefined) => {
		setWidth(nextWidth);
		onWidthChange(nextWidth);
	};
	return [width, storeWidth] as const;
}

function SidePanelDemo(props: Readonly<DemoProps>) {
	const { side = 'right', isResizable = true } = props;
	const [width, storeWidth] = useStoredWidth(props);

	return (
		<div className="flex min-h-dvh">
			<main className="min-w-0 flex-1 p-6">
				<h1 className="text-lg font-medium">
					Width: {width === undefined ? 'default' : `${width}px`}
				</h1>
			</main>
			<SidePanel
				isOpen
				onClose={() => {}}
				title="Details"
				side={side}
				overlayBelow="never"
				width={width}
				onWidthChange={isResizable ? storeWidth : undefined}
			>
				<p>Drag the edge, use the arrows on it, or click its grip.</p>
			</SidePanel>
		</div>
	);
}

function DrawerDemo(props: Readonly<DemoProps>) {
	const [width, storeWidth] = useStoredWidth(props);

	return (
		<Drawer
			isOpen
			onClose={() => {}}
			title="Details"
			side={props.side}
			width={width}
			onWidthChange={storeWidth}
		>
			<p>Drag the edge, use the arrows on it, or click its grip.</p>
		</Drawer>
	);
}

const meta = {
	title: 'Components/Resizable panels',
	component: SidePanelDemo,
	parameters: { layout: 'fullscreen' },
	args: { onWidthChange: fn() },
} satisfies Meta<typeof SidePanelDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

function wait(delayMs: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, delayMs));
}

/** Waits for the hint tooltip, loaded on demand: it wraps the handle in a new node. */
async function getHandle(canvasElement: HTMLElement): Promise<HTMLElement> {
	const body = getPortalScope(canvasElement);
	const queryHandle = () =>
		body.getByRole('separator', { name: 'Resize panel' });
	await waitFor(() =>
		expect(queryHandle().closest('[data-ms-slot="tooltip"]')).not.toBeNull()
	);
	return queryHandle();
}

function getGrip(handle: HTMLElement): HTMLElement {
	const grip = handle.querySelector<HTMLElement>('[data-resize-grip]');
	if (!grip) throw new Error('expected a grip on the handle');
	return grip;
}

function getPanel(handle: HTMLElement): HTMLElement {
	const panel = document.getElementById(
		handle.getAttribute('aria-controls') ?? ''
	);
	if (!panel) throw new Error('expected the handle to control the panel');
	return panel;
}

async function expectWidth(
	handle: HTMLElement,
	widthPx: number
): Promise<void> {
	await waitFor(() =>
		expect(getPanel(handle).getBoundingClientRect().width).toBe(widthPx)
	);
	await waitFor(() =>
		expect(handle).toHaveAttribute('aria-valuenow', String(widthPx))
	);
}

async function dragBy(
	handle: HTMLElement,
	travelPx: number
): Promise<() => Promise<void>> {
	const user = userEvent.setup();
	const { left, width, top } = handle.getBoundingClientRect();
	const start = { clientX: left + width / 2, clientY: top + 40 };
	const end = { ...start, clientX: start.clientX + travelPx };
	await user.pointer([
		{ keys: '[MouseLeft>]', target: handle, coords: start },
		{ target: handle, coords: end },
	]);
	return () => user.pointer({ keys: '[/MouseLeft]', coords: end });
}

async function openDrawerHandle(
	canvasElement: HTMLElement
): Promise<HTMLElement> {
	const dialog = await getPortalScope(canvasElement).findByRole('dialog');
	await waitForDialogOpen(dialog);
	return getHandle(canvasElement);
}

export const SidePanelResizable: Story = {};

export const DrawerResizable: Story = {
	render: (args) => <DrawerDemo {...args} />,
};

export const Dragging: Story = {
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, args }) => {
		const handle = await getHandle(canvasElement);
		await expectWidth(handle, DEFAULT_WIDTH_PX);

		const release = await dragBy(handle, -DRAG_PX);

		await expectWidth(handle, DEFAULT_WIDTH_PX + DRAG_PX);
		await expect(getComputedStyle(getPanel(handle)).transitionDuration).toBe(
			'0s'
		);
		await expect(args.onWidthChange).not.toHaveBeenCalled();
		await release();
		await wait(PAST_CLICK_DELAY_MS);
		await expect(args.onWidthChange).toHaveBeenCalledOnce();
		await expect(args.onWidthChange).toHaveBeenCalledWith(
			DEFAULT_WIDTH_PX + DRAG_PX
		);
	},
};

export const DraggingLeftDrawer: Story = {
	args: { side: 'left' },
	render: (args) => <DrawerDemo {...args} />,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, args }) => {
		const handle = await openDrawerHandle(canvasElement);
		await expectWidth(handle, DEFAULT_WIDTH_PX);

		const release = await dragBy(handle, DRAG_PX);
		await release();

		await expectWidth(handle, DEFAULT_WIDTH_PX + DRAG_PX);
		await expect(args.onWidthChange).toHaveBeenCalledOnce();
	},
};

export const RealMouseDrag: Story = {
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, args }) => {
		const handle = await getHandle(canvasElement);
		const heading = within(canvasElement).getByRole('heading', { level: 1 });

		await dragElementTo(handle, heading);

		await waitFor(() => expect(args.onWidthChange).toHaveBeenCalledOnce());
		await expectWidth(handle, MAX_WIDTH_PX);
		await expect(handle).not.toHaveAttribute('data-dragging');
	},
};

export const Keyboard: Story = {
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, args }) => {
		const handle = await getHandle(canvasElement);
		handle.focus();

		await userEvent.keyboard('{ArrowLeft}');
		await expectWidth(handle, DEFAULT_WIDTH_PX + 16);
		await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}');
		await expectWidth(handle, DEFAULT_WIDTH_PX + 16 - 64);
		await userEvent.keyboard('{End}{ArrowLeft}');
		await expectWidth(handle, MAX_WIDTH_PX);
		await userEvent.keyboard('{Home}{ArrowRight}');
		await expectWidth(handle, MIN_WIDTH_PX);
		await expect(args.onWidthChange).toHaveBeenCalledTimes(6);
		await expect(handle).toHaveAttribute('aria-valuemin', String(MIN_WIDTH_PX));
		await expect(handle).toHaveAttribute('aria-valuemax', String(MAX_WIDTH_PX));
	},
};

export const ResetFromKeyboard: Story = {
	args: { initialWidth: 500 },
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, args }) => {
		(await getHandle(canvasElement)).focus();

		await userEvent.keyboard('{Enter}');

		await expect(args.onWidthChange).toHaveBeenCalledOnce();
		await expect(args.onWidthChange).toHaveBeenCalledWith(undefined);
		await expectWidth(await getHandle(canvasElement), DEFAULT_WIDTH_PX);
	},
};

export const SecondPressHeldOnGrip: Story = {
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, args }) => {
		const handle = await getHandle(canvasElement);
		const grip = getGrip(handle);
		const user = userEvent.setup();

		await user.pointer([
			{ keys: '[MouseLeft]', target: grip },
			{ keys: '[MouseLeft>]', target: grip },
		]);
		await wait(PAST_CLICK_DELAY_MS);
		await user.pointer({ keys: '[/MouseLeft]', target: grip });
		await wait(PAST_CLICK_DELAY_MS);

		// The second release ends a double-click: the reset, and no numeric width.
		await expect(args.onWidthChange).toHaveBeenCalledOnce();
		await expect(args.onWidthChange).toHaveBeenCalledWith(undefined);
	},
};

export const ClickOnGrip: Story = {
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, args }) => {
		const handle = await getHandle(canvasElement);

		await clickElement(getGrip(handle));

		await expect(args.onWidthChange).not.toHaveBeenCalled();
		await expectWidth(handle, MAX_WIDTH_PX);
		await expect(args.onWidthChange).toHaveBeenCalledOnce();
		await expect(args.onWidthChange).toHaveBeenCalledWith(MAX_WIDTH_PX);
	},
};

export const DoubleClickOnGrip: Story = {
	args: { initialWidth: 500 },
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, args }) => {
		const handle = await getHandle(canvasElement);

		await doubleClickElement(getGrip(handle));
		await wait(PAST_CLICK_DELAY_MS);

		await expect(args.onWidthChange).toHaveBeenCalledOnce();
		await expect(args.onWidthChange).toHaveBeenCalledWith(undefined);
		await expectWidth(handle, DEFAULT_WIDTH_PX);
	},
};

export const ClickOnLine: Story = {
	args: { initialWidth: 500 },
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, args }) => {
		const handle = await getHandle(canvasElement);

		await clickElement(handle, ON_THE_LINE);
		await wait(PAST_CLICK_DELAY_MS);

		await expect(args.onWidthChange).not.toHaveBeenCalled();
	},
};

export const DoubleClickOnLine: Story = {
	args: { initialWidth: 500 },
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, args }) => {
		const handle = await getHandle(canvasElement);

		await doubleClickElement(handle, ON_THE_LINE);
		await wait(PAST_CLICK_DELAY_MS);

		await expect(args.onWidthChange).toHaveBeenCalledOnce();
		await expect(args.onWidthChange).toHaveBeenCalledWith(undefined);
	},
};

export const NotResizable: Story = {
	args: { isResizable: false, initialWidth: 500 },
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.queryByRole('separator')).not.toBeInTheDocument();
		await expect(
			canvas.getByRole('complementary').getBoundingClientRect().width
		).toBe(500);
	},
};

export const NarrowViewport: Story = {
	args: { initialWidth: 500 },
	render: (args) => <DrawerDemo {...args} />,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const { innerWidth, innerHeight } = window;
		const body = getPortalScope(canvasElement);
		await setViewport(390, 800);
		try {
			const dialog = await body.findByRole('dialog');
			await waitForDialogOpen(dialog);

			await waitFor(() =>
				expect(body.queryByRole('separator')).not.toBeInTheDocument()
			);
			await expect(dialog.getBoundingClientRect().width).toBe(390);
		} finally {
			await setViewport(innerWidth, innerHeight);
		}
	},
};
