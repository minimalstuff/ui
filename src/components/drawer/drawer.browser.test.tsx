import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { DrawerTrigger } from '#components/drawer/drawer_trigger';
import { NestedDrawersExample } from '#components/drawer/examples/nested_drawers.example';
import { WithConfirmModalExample } from '#components/drawer/examples/with_confirm_modal.example';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { withFullMotion, withViewport } from '#testing/browser_environment.ts';
import { ConsumerUtilities } from '#testing/consumer_utilities.tsx';
import {
	expectDialogCreatesNoContainingBlock,
	expectFocusOn,
	waitForDialogOpen,
	waitForRemoval,
	waitPastModalExitAnimation,
} from '#testing/play_helpers.ts';

const DESKTOP_VIEWPORT = { width: 1280, height: 800 };
const DESKTOP_WIDTH_BY_SIZE = {
	sm: '360px',
	md: '420px',
	lg: '520px',
} as const;

async function openDrawer(): Promise<HTMLElement> {
	await userEvent.click(screen.getByRole('button', { name: 'Open drawer' }));
	return within(document.body).findByRole('dialog', { name: 'Settings' });
}

async function expectSliding(panel: HTMLElement): Promise<void> {
	await waitFor(() =>
		expect(
			panel
				.getAnimations()
				.map((animation) =>
					animation instanceof CSSTransition ? animation.transitionProperty : ''
				)
		).toContain('translate')
	);
}

describe('Drawer', () => {
	it('should open named by its title and return focus to the trigger when Escape closes it', async () => {
		render(<DrawerTrigger />);
		const body = within(document.body);
		const trigger = screen.getByRole('button', { name: 'Open drawer' });

		const dialog = await openDrawer();
		await expectDialogCreatesNoContainingBlock(dialog);

		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('dialog'));
		expect(body.queryByRole('dialog')).toBeNull();
		await expectFocusOn(trigger);
	});

	it('should open without a containing block and close on Escape when it is unstyled', async () => {
		render(
			<DrawerTrigger
				unstyled
				panelClassName="bg-slate-900 text-slate-100 border-l-4 border-fuchsia-500 p-6"
				backdropClassName="bg-fuchsia-950/70"
			/>
		);
		const body = within(document.body);

		const dialog = await openDrawer();
		await expectDialogCreatesNoContainingBlock(dialog);

		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('dialog'));
		expect(body.queryByRole('dialog')).toBeNull();
	});

	it('should be named by the title of the size lg drawer when its trigger is clicked', async () => {
		render(
			<>
				{(['sm', 'md', 'lg'] as const).map((size) => (
					<DrawerTrigger key={size} size={size} label={`Size ${size}`} />
				))}
			</>
		);

		await userEvent.click(
			screen.getAllByRole('button', { name: 'Open drawer' })[2]
		);

		expect(
			await within(document.body).findByRole('dialog', { name: 'Size lg' })
		).toBeInTheDocument();
	});

	it.each(Object.entries(DESKTOP_WIDTH_BY_SIZE))(
		'should be %s wide on a desktop when a consumer stylesheet loads after the library one',
		async (size, expectedWidth) => {
			render(
				<ConsumerUtilities>
					<DrawerTrigger size={size as keyof typeof DESKTOP_WIDTH_BY_SIZE} />
				</ConsumerUtilities>
			);

			await withViewport(DESKTOP_VIEWPORT, async () => {
				const panel = await openDrawer();

				expect(getComputedStyle(panel).width).toBe(expectedWidth);
			});
		}
	);

	it('should stay open when Escape is pressed and it is not dismissible', async () => {
		render(<DrawerTrigger isDismissible={false} />);

		const dialog = await openDrawer();
		await waitForDialogOpen(dialog);
		await userEvent.keyboard('{Escape}');
		await waitPastModalExitAnimation();

		expect(dialog).toHaveAttribute('data-state', 'open');
		expect(dialog).toBeVisible();
	});

	it('should close the confirmation first and keep focus inside the drawer when Escape is pressed', async () => {
		render(
			<>
				<ModalProvider />
				<WithConfirmModalExample />
			</>
		);
		const body = within(document.body);

		await userEvent.click(screen.getByRole('button', { name: 'Open drawer' }));
		const drawer = await body.findByRole('dialog', { name: 'Settings' });
		await waitForDialogOpen(drawer);

		await userEvent.click(
			body.getByRole('button', { name: 'Discard changes…' })
		);
		const confirmation = await body.findByRole('alertdialog', {
			name: 'Discard changes?',
		});
		await waitForDialogOpen(confirmation);
		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('alertdialog'));

		expect(drawer).toBeVisible();
		expect(drawer.contains(document.activeElement)).toBe(true);
	});

	it('should return focus to the first opener when two nested drawers are closed together', async () => {
		render(
			<main>
				<NestedDrawersExample />
			</main>
		);
		const body = within(document.body);
		const opener = screen.getByRole('button', {
			name: 'Open the first drawer',
		});

		await userEvent.click(opener);
		await waitForDialogOpen(await body.findByRole('dialog', { name: 'First' }));
		await userEvent.click(
			body.getByRole('button', { name: 'Open the second drawer' })
		);
		await waitForDialogOpen(
			await body.findByRole('dialog', { name: 'Second' })
		);
		await userEvent.click(body.getByRole('button', { name: 'Close both' }));

		await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
		await expectFocusOn(opener);
	});

	it('should slide in and out when motion is on', async () => {
		render(<DrawerTrigger />);
		const body = within(document.body);

		await withFullMotion(async () => {
			const panel = await openDrawer();
			await expectSliding(panel);
			await waitForDialogOpen(panel);

			await userEvent.click(body.getByRole('button', { name: 'Close' }));
			await expectSliding(panel);
			await waitForRemoval(() => body.queryByRole('dialog'));
			expect(body.queryByRole('dialog')).toBeNull();
		});
	});

	it('should not slide when the visitor prefers reduced motion', async () => {
		render(<DrawerTrigger />);
		const body = within(document.body);

		const panel = await openDrawer();
		await waitFor(() => expect(panel).toHaveAttribute('data-state', 'open'));
		const translatesWhenClosed: string[] = [];
		const closedObserver = new MutationObserver(() => {
			if (panel.getAttribute('data-state') !== 'closed') return;
			translatesWhenClosed.push(getComputedStyle(panel).translate);
		});
		closedObserver.observe(panel, {
			attributes: true,
			attributeFilter: ['data-state'],
		});
		await userEvent.click(body.getByRole('button', { name: 'Close' }));
		await waitFor(() => expect(translatesWhenClosed).toHaveLength(1));
		closedObserver.disconnect();

		expect(translatesWhenClosed[0]).not.toContain('100%');
		expect(translatesWhenClosed[0]).toMatch(/^(none|0px)/);
	});
});
