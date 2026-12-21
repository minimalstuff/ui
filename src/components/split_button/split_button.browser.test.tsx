import { render, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { MenuItem } from '#components/menu_item/menu_item';
import { SplitButton } from '#components/split_button/split_button';
import { splitButtonDocs } from '#components/split_button/split_button.docs';
import { ConsumerUtilities } from '#testing/consumer_utilities.tsx';
import {
	expectFocusOn,
	getPortalScope,
	waitForRemoval,
} from '#testing/play_helpers.ts';
import { StatesGallery } from '#testing/states/states_gallery.tsx';

const MENU_TRIGGER_NAME = 'More save options';

function renderSaveButton(
	props: Partial<Parameters<typeof SplitButton>[0]> = {}
) {
	const onClick = vi.fn<() => void>();
	const view = render(
		<SplitButton
			startIcon="i-mdi-content-save-outline"
			menuLabel={MENU_TRIGGER_NAME}
			onClick={onClick}
			menu={
				<>
					<MenuItem onClick={vi.fn<() => void>()}>Save as draft</MenuItem>
					<MenuItem onClick={vi.fn<() => void>()}>Save a copy</MenuItem>
				</>
			}
			{...props}
		>
			Save
		</SplitButton>
	);
	return { ...view, onClick };
}

describe('SplitButton', () => {
	it('should reach both halves with Tab, open the menu with Enter and call onClick from the main button', async () => {
		const { container, onClick } = renderSaveButton();
		const canvas = within(container);
		const body = getPortalScope(container);
		const main = canvas.getByRole('button', { name: 'Save' });
		const trigger = canvas.getByRole('button', { name: MENU_TRIGGER_NAME });

		await userEvent.tab();
		await expectFocusOn(main);
		await userEvent.tab();
		await expectFocusOn(trigger);

		await userEvent.keyboard('{Enter}');
		await body.findByRole('menu');

		await userEvent.click(body.getByText('Save as draft'));
		await waitForRemoval(() => body.queryByRole('menu'));

		await userEvent.click(main);
		expect(onClick).toHaveBeenCalledOnce();
	});

	it('should keep the menu closed when the trigger is clicked while loading', async () => {
		const { container } = renderSaveButton({ loading: true });
		const body = getPortalScope(container);

		await userEvent.click(
			within(container).getByRole('button', { name: MENU_TRIGGER_NAME })
		);

		expect(body.queryByRole('menu')).toBeNull();
	});

	it('should disable both halves when disabled', () => {
		const { container } = renderSaveButton({ disabled: true });
		const canvas = within(container);

		expect(canvas.getByRole('button', { name: 'Save' })).toBeDisabled();
		expect(
			canvas.getByRole('button', { name: MENU_TRIGGER_NAME })
		).toBeDisabled();
	});

	it('should square the inner corners of both halves when a consumer stylesheet loads after the library one', () => {
		const { container } = render(
			<ConsumerUtilities>
				<div className="flex flex-col gap-4">
					{(['solid', 'outline'] as const).map((variant) => (
						<SplitButton
							key={variant}
							variant={variant}
							menuLabel={`${variant} options`}
							menu={
								<MenuItem onClick={vi.fn<() => void>()}>Save as draft</MenuItem>
							}
						>
							{variant}
						</SplitButton>
					))}
				</div>
			</ConsumerUtilities>
		);
		const getStyle = (name: string) =>
			getComputedStyle(within(container).getByRole('button', { name }));
		const solidMain = getStyle('solid');
		const solidTrigger = getStyle('solid options');
		const outlineMain = getStyle('outline');
		const outlineTrigger = getStyle('outline options');

		expect(solidMain.borderTopRightRadius).toBe('0px');
		expect(solidMain.borderBottomRightRadius).toBe('0px');
		expect(outlineMain.borderTopRightRadius).toBe('0px');
		expect(solidTrigger.borderTopLeftRadius).toBe('0px');
		expect(solidTrigger.borderBottomLeftRadius).toBe('0px');
		expect(outlineTrigger.borderBottomLeftRadius).toBe('0px');
		expect(outlineTrigger.borderLeftWidth).toBe('0px');
		expect(solidTrigger.borderLeftColor).not.toBe('rgba(0, 0, 0, 0)');
	});

	it('should open the menu of the menu open state when its trigger is clicked', async () => {
		const { container } = render(
			<StatesGallery
				manifest={splitButtonDocs.states}
				render={splitButtonDocs.render}
			/>
		);
		const menuOpenState = container.querySelector<HTMLElement>(
			'[data-ms-state="menu open"]'
		);
		if (!menuOpenState) throw new Error('The menu open state is not rendered');

		await userEvent.click(
			within(menuOpenState).getByRole('button', { name: MENU_TRIGGER_NAME })
		);

		const menu = await getPortalScope(container).findByRole('menu');
		await waitFor(() => expect(menu).toBeVisible());
	});
});
