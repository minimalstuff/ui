import { render, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Button } from '#components/button/button';
import { Tooltip } from '#components/tooltip/tooltip';
import { HoldExitStyle } from '#testing/states/hold_exit_style.tsx';

const OPEN_TOOLTIP_SELECTOR = '[role="tooltip"][data-state="open"]';
const CLOSED_TOOLTIP_SELECTOR = '[role=tooltip][data-state=closed]';
const TOOLTIP_OPEN_TIMEOUT_MS = 10_000;
const CLOSING_AREA_STYLE = {
	display: 'flex',
	flexWrap: 'wrap',
	gap: 128,
	padding: 128,
} as const;
const CLOSING_POSITIONS = ['top', 'bottom', 'left', 'right'] as const;

async function hoverThenLeave(trigger: HTMLElement): Promise<void> {
	await userEvent.hover(trigger);
	await waitFor(
		() =>
			expect(
				trigger.ownerDocument.querySelector(OPEN_TOOLTIP_SELECTOR)
			).not.toBeNull(),
		{ timeout: TOOLTIP_OPEN_TIMEOUT_MS }
	);
	await userEvent.unhover(trigger);
	await waitFor(() =>
		expect(
			trigger.ownerDocument.querySelector(CLOSED_TOOLTIP_SELECTOR)
		).not.toBeNull()
	);
}

function ClosingTooltips() {
	return (
		<div style={CLOSING_AREA_STYLE}>
			<HoldExitStyle selector={CLOSED_TOOLTIP_SELECTOR} />
			{CLOSING_POSITIONS.map((position) => (
				<Tooltip key={position} position={position} content="Tooltip text">
					<Button>{position}</Button>
				</Tooltip>
			))}
		</div>
	);
}

describe('Tooltip states', () => {
	it('should keep every tooltip on screen while it closes when the exit is held', async () => {
		const { container } = render(<ClosingTooltips />);
		const triggers = Array.from(
			container.querySelectorAll<HTMLElement>('[data-ms-slot="tooltip"]')
		);

		for (const trigger of triggers) {
			// oxlint-disable-next-line no-await-in-loop -- the pointer visits one trigger at a time
			await hoverThenLeave(trigger);
		}

		await waitFor(() =>
			expect(
				within(document.body).getAllByRole('tooltip', { hidden: true })
			).toHaveLength(CLOSING_POSITIONS.length)
		);
	});
});
