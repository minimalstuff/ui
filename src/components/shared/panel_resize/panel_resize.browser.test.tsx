import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent as browserUserEvent } from 'vitest/browser';

import { Drawer } from '#components/drawer/drawer';
import type { PanelSide } from '#components/shared/panel_resize/panel_side';
import { SidePanel } from '#components/side_panel/side_panel';
import { publishDeclaredConditions } from '#storybook/style_check/publish_declared_conditions.ts';
import { withViewport } from '#testing/browser_environment.ts';
import { waitForDialogOpen } from '#testing/play_helpers.ts';

const DEFAULT_WIDTH_PX = 420;
const MIN_WIDTH_PX = 280;
const MAX_WIDTH_PX = 720;
const KEYBOARD_STEP_PX = 16;
const KEYBOARD_LARGE_STEP_PX = 64;
const DESKTOP_VIEWPORT = { width: 1280, height: 800 };
const NARROW_VIEWPORT = { width: 390, height: 800 };
/** Longer than the delay a click on the grip waits for a second one. */
const PAST_CLICK_DELAY_MS = 400;
const DRAG_PX = 100;
const HANDLE_DRAG_OFFSET_PX = 40;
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

function renderSidePanel(
	props: Omit<DemoProps, 'onWidthChange'> = {}
): ReturnType<typeof vi.fn<DemoProps['onWidthChange']>> {
	const onWidthChange = vi.fn<DemoProps['onWidthChange']>();
	render(<SidePanelDemo {...props} onWidthChange={onWidthChange} />);
	return onWidthChange;
}

function renderDrawer(
	props: Omit<DemoProps, 'onWidthChange'> = {}
): ReturnType<typeof vi.fn<DemoProps['onWidthChange']>> {
	const onWidthChange = vi.fn<DemoProps['onWidthChange']>();
	render(<DrawerDemo {...props} onWidthChange={onWidthChange} />);
	return onWidthChange;
}

function wait(delayMs: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, delayMs));
}

/** Waits for the hint tooltip, loaded on demand: it wraps the handle in a new node. */
async function getHandle(): Promise<HTMLElement> {
	const body = within(document.body);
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
	const start = {
		clientX: left + width / 2,
		clientY: top + HANDLE_DRAG_OFFSET_PX,
	};
	const end = { ...start, clientX: start.clientX + travelPx };
	await user.pointer([
		{ keys: '[MouseLeft>]', target: handle, coords: start },
		{ target: handle, coords: end },
	]);
	return () => user.pointer({ keys: '[/MouseLeft]', coords: end });
}

async function openDrawerHandle(): Promise<HTMLElement> {
	const dialog = await within(document.body).findByRole('dialog');
	await waitForDialogOpen(dialog);
	return getHandle();
}

const STYLE_CHECK_VIEWPORT_WIDTH = 1300;

beforeEach(() => {
	publishDeclaredConditions({
		conditions: [{ viewportWidth: STYLE_CHECK_VIEWPORT_WIDTH }],
	});
});

describe('Resizable panels', () => {
	const initialViewport = { width: 0, height: 0 };

	beforeEach(async () => {
		initialViewport.width = window.innerWidth;
		initialViewport.height = window.innerHeight;
		await page.viewport(DESKTOP_VIEWPORT.width, DESKTOP_VIEWPORT.height);
	});

	afterEach(async () => {
		await page.viewport(initialViewport.width, initialViewport.height);
	});

	it('should follow the pointer while dragging and report the width once it is released', async () => {
		const onWidthChange = renderSidePanel();
		const handle = await getHandle();
		await expectWidth(handle, DEFAULT_WIDTH_PX);

		const release = await dragBy(handle, -DRAG_PX);

		await expectWidth(handle, DEFAULT_WIDTH_PX + DRAG_PX);
		expect(getComputedStyle(getPanel(handle)).transitionDuration).toBe('0s');
		expect(onWidthChange).not.toHaveBeenCalled();
		await release();
		await wait(PAST_CLICK_DELAY_MS);
		expect(onWidthChange).toHaveBeenCalledOnce();
		expect(onWidthChange).toHaveBeenCalledWith(DEFAULT_WIDTH_PX + DRAG_PX);
	});

	it('should widen a left drawer when its handle is dragged to the right', async () => {
		publishDeclaredConditions({
			conditions: [
				{ viewportWidth: STYLE_CHECK_VIEWPORT_WIDTH },
				{ viewportWidth: STYLE_CHECK_VIEWPORT_WIDTH, forcedState: 'hover' },
				{
					viewportWidth: STYLE_CHECK_VIEWPORT_WIDTH,
					forcedState: 'focus-visible',
				},
			],
		});
		const onWidthChange = renderDrawer({ side: 'left' });
		const handle = await openDrawerHandle();
		await expectWidth(handle, DEFAULT_WIDTH_PX);

		const release = await dragBy(handle, DRAG_PX);
		await release();

		await expectWidth(handle, DEFAULT_WIDTH_PX + DRAG_PX);
		expect(onWidthChange).toHaveBeenCalledOnce();
	});

	it('should grow to the maximum width when the handle is dragged with the real mouse to the far side', async () => {
		const onWidthChange = renderSidePanel();
		const handle = await getHandle();
		const heading = screen.getByRole('heading', { level: 1 });

		await browserUserEvent.dragAndDrop(handle, heading);

		await waitFor(() => expect(onWidthChange).toHaveBeenCalledOnce());
		await expectWidth(handle, MAX_WIDTH_PX);
		expect(handle).not.toHaveAttribute('data-dragging');
	});

	it('should resize with the arrow, Shift, Home and End keys within the bounds', async () => {
		const onWidthChange = renderSidePanel();
		const handle = await getHandle();
		handle.focus();

		await userEvent.keyboard('{ArrowLeft}');
		await expectWidth(handle, DEFAULT_WIDTH_PX + KEYBOARD_STEP_PX);
		await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}');
		await expectWidth(
			handle,
			DEFAULT_WIDTH_PX + KEYBOARD_STEP_PX - KEYBOARD_LARGE_STEP_PX
		);
		await userEvent.keyboard('{End}{ArrowLeft}');
		await expectWidth(handle, MAX_WIDTH_PX);
		await userEvent.keyboard('{Home}{ArrowRight}');
		await expectWidth(handle, MIN_WIDTH_PX);
		expect(onWidthChange).toHaveBeenCalledTimes(6);
		expect(handle).toHaveAttribute('aria-valuemin', String(MIN_WIDTH_PX));
		expect(handle).toHaveAttribute('aria-valuemax', String(MAX_WIDTH_PX));
	});

	it('should reset the width when Enter is pressed on the handle', async () => {
		const onWidthChange = renderSidePanel({ initialWidth: 500 });
		(await getHandle()).focus();

		await userEvent.keyboard('{Enter}');

		expect(onWidthChange).toHaveBeenCalledOnce();
		expect(onWidthChange).toHaveBeenCalledWith(undefined);
		await expectWidth(await getHandle(), DEFAULT_WIDTH_PX);
	});

	it('should reset the width and report no numeric width when the second press is held on the grip', async () => {
		const onWidthChange = renderSidePanel();
		const grip = getGrip(await getHandle());
		const user = userEvent.setup();

		await user.pointer([
			{ keys: '[MouseLeft]', target: grip },
			{ keys: '[MouseLeft>]', target: grip },
		]);
		await wait(PAST_CLICK_DELAY_MS);
		await user.pointer({ keys: '[/MouseLeft]', target: grip });
		await wait(PAST_CLICK_DELAY_MS);

		expect(onWidthChange).toHaveBeenCalledOnce();
		expect(onWidthChange).toHaveBeenCalledWith(undefined);
	});

	it('should grow to the maximum width after a click on the grip', async () => {
		const onWidthChange = renderSidePanel();
		const handle = await getHandle();

		await browserUserEvent.click(getGrip(handle));

		expect(onWidthChange).not.toHaveBeenCalled();
		await expectWidth(handle, MAX_WIDTH_PX);
		expect(onWidthChange).toHaveBeenCalledOnce();
		expect(onWidthChange).toHaveBeenCalledWith(MAX_WIDTH_PX);
	});

	it('should reset the width after a double click on the grip', async () => {
		const onWidthChange = renderSidePanel({ initialWidth: 500 });
		const handle = await getHandle();

		await browserUserEvent.dblClick(getGrip(handle));
		await wait(PAST_CLICK_DELAY_MS);

		expect(onWidthChange).toHaveBeenCalledOnce();
		expect(onWidthChange).toHaveBeenCalledWith(undefined);
		await expectWidth(handle, DEFAULT_WIDTH_PX);
	});

	it('should ignore a click on the line of the handle', async () => {
		publishDeclaredConditions({
			conditions: [
				{ viewportWidth: STYLE_CHECK_VIEWPORT_WIDTH },
				{ viewportWidth: STYLE_CHECK_VIEWPORT_WIDTH, forcedState: 'hover' },
				{
					viewportWidth: STYLE_CHECK_VIEWPORT_WIDTH,
					forcedState: 'focus-visible',
				},
			],
		});
		const onWidthChange = renderSidePanel({ initialWidth: 500 });
		const handle = await getHandle();

		await browserUserEvent.click(handle, { position: ON_THE_LINE });
		await wait(PAST_CLICK_DELAY_MS);

		expect(onWidthChange).not.toHaveBeenCalled();
	});

	it('should reset the width after a double click on the line of the handle', async () => {
		const onWidthChange = renderSidePanel({ initialWidth: 500 });
		const handle = await getHandle();

		await browserUserEvent.dblClick(handle, { position: ON_THE_LINE });
		await wait(PAST_CLICK_DELAY_MS);

		expect(onWidthChange).toHaveBeenCalledOnce();
		expect(onWidthChange).toHaveBeenCalledWith(undefined);
	});

	it('should render no handle when the panel is not resizable', () => {
		renderSidePanel({ isResizable: false, initialWidth: 500 });

		expect(screen.queryByRole('separator')).not.toBeInTheDocument();
		expect(
			screen.getByRole('complementary').getBoundingClientRect().width
		).toBe(500);
	});

	it('should drop the handle and fill the viewport width on a narrow viewport', async () => {
		renderDrawer({ initialWidth: 500 });
		const body = within(document.body);

		await withViewport(NARROW_VIEWPORT, async () => {
			const dialog = await body.findByRole('dialog');
			await waitForDialogOpen(dialog);

			await waitFor(() =>
				expect(body.queryByRole('separator')).not.toBeInTheDocument()
			);
			expect(dialog.getBoundingClientRect().width).toBe(NARROW_VIEWPORT.width);
		});
	});
});
