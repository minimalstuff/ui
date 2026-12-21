import { render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';

import { Drawer, type DrawerSide } from '#components/drawer/drawer';
import { HoldExitStyle } from '#testing/states/hold_exit_style.tsx';
import { publishDeclaredConditions } from '#testing/style_check/publish_declared_conditions.ts';

const OPEN_DIALOG_SELECTOR = '[aria-modal="true"][data-state="open"]';
const CLOSED_DIALOG_SELECTOR = '[aria-modal=true][data-state=closed]';
const DIALOG_OPEN_TIMEOUT_MS = 10_000;

function DismissibleDrawer({ side }: Readonly<{ side: DrawerSide }>) {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<Drawer
			isOpen={isOpen}
			onClose={() => setIsOpen(false)}
			title="Drawer"
			side={side}
		>
			<p>Content of the drawer.</p>
		</Drawer>
	);
}

describe('Drawer states', () => {
	it.each(['left', 'right'] as const)(
		'should keep the drawer on screen while it closes on the %s when the exit is held',
		async (side) => {
			publishDeclaredConditions({
				conditions: [{ motion: 'reduce' }, { motion: 'no-preference' }],
			});
			render(
				<>
					<HoldExitStyle selector={CLOSED_DIALOG_SELECTOR} />
					<DismissibleDrawer side={side} />
				</>
			);

			await waitFor(
				() =>
					expect(document.querySelector(OPEN_DIALOG_SELECTOR)).not.toBeNull(),
				{ timeout: DIALOG_OPEN_TIMEOUT_MS }
			);
			await userEvent.keyboard('{Escape}');

			await waitFor(() =>
				expect(document.querySelector(CLOSED_DIALOG_SELECTOR)).not.toBeNull()
			);
		}
	);
});
