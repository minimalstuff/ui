import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Button } from '#components/button/button';
import { CheckboxOptions } from '#components/checkbox_options/checkbox_options';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { RadioOptions } from '#components/radio_options/radio_options';
import { Switch } from '#components/switch/switch';
import { Tooltip } from '#components/tooltip/tooltip';

const SCROLL_PANEL_HEIGHT_PX = 240;
const SCROLL_PANEL_TOP_OFFSET_PX = 40;
const SCROLL_PANEL_LEADING_CONTENT_PX = 600;

function InsideScrollingPanel() {
	return (
		<div
			data-testid="outer-scroller"
			style={{
				position: 'relative',
				width: 360,
				height: 480,
				overflowY: 'auto',
			}}
		>
			<div style={{ height: SCROLL_PANEL_TOP_OFFSET_PX }} />
			<div
				data-testid="panel"
				style={{
					height: SCROLL_PANEL_HEIGHT_PX,
					overflowY: 'auto',
					display: 'flex',
					flexDirection: 'column',
					gap: 16,
				}}
			>
				<div
					style={{ height: SCROLL_PANEL_LEADING_CONTENT_PX, flexShrink: 0 }}
				/>
				<RadioOptions label="Plan" options={['Free', 'Pro', 'Team']} />
				<CheckboxOptions label="Extras" options={['Backups', 'Alerts']} />
				<Switch label="Notifications" />
				<div style={{ display: 'flex', gap: 8 }}>
					<Tooltip content="Helpful hint">
						<Button>Hint</Button>
					</Tooltip>
					<Menu trigger={<Button>Actions</Button>}>
						<MenuItem onClick={() => undefined}>Rename</MenuItem>
					</Menu>
				</div>
			</div>
			<div style={{ height: 400 }} />
		</div>
	);
}

describe('RadioOptions', () => {
	it('should focus the first option and show the focus ring when Tab is pressed', async () => {
		render(
			<RadioOptions
				label="Pick a fruit"
				options={['Apple', 'Banana', 'Cherry']}
			/>
		);
		const firstOption = screen.getByRole('radio', { name: 'Apple' });

		await userEvent.tab();

		expect(firstOption).toHaveFocus();
		const ring = firstOption.closest('label');
		if (!ring) throw new Error('expected a focus-ring wrapper label');
		expect(getComputedStyle(ring).boxShadow).not.toBe('none');
	});

	it('should keep the outer container where it is and add no space under the trigger button when used inside a scrolling panel', async () => {
		render(<InsideScrollingPanel />);
		const outerScroller = screen.getByTestId('outer-scroller');
		const panel = screen.getByTestId('panel');

		panel.scrollTop = SCROLL_PANEL_LEADING_CONTENT_PX;
		await userEvent.click(screen.getByRole('radio', { name: 'Pro' }));
		await userEvent.click(screen.getByRole('checkbox', { name: 'Alerts' }));
		expect(outerScroller.scrollTop).toBe(0);

		const button = screen.getByRole('button', { name: 'Actions' });
		const wrapper = button.parentElement;
		if (!wrapper) throw new Error('expected a trigger wrapper');
		expect(wrapper.getBoundingClientRect().height).toBe(
			button.getBoundingClientRect().height
		);
	});
});
