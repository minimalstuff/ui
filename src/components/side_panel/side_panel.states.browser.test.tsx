import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Button } from '#components/button/button';
import { SidePanel } from '#components/side_panel/side_panel';
import type { SidePanelState } from '#components/side_panel/side_panel.states';
import { SIDE_PANEL_STATES } from '#components/side_panel/side_panel.states';
import { SIDE_PANEL_RADIUS_STATES } from '#components/side_panel/side_panel.states.radius';
import { SidePanelAside } from '#components/side_panel/side_panel_aside';
import { readRenderedStateNames } from '#testing/read_rendered_states.ts';
import { StatesGallery } from '#testing/states/states_gallery.tsx';
import { publishDeclaredConditions } from '#testing/style_check/publish_declared_conditions.ts';

function ignoreClose(): void {}

function ignoreWidthChange(): void {}

function PanelState({ state }: Readonly<{ state: Partial<SidePanelState> }>) {
	const {
		label = 'Details',
		isOpen = true,
		hasFooter = false,
		isResizable = false,
		side = 'right',
		size = 'md',
		overlayBelow = 'xl',
		...defaults
	} = state;
	const footer = hasFooter ? <Button>Save</Button> : undefined;

	if (isOpen) {
		return (
			<SidePanel
				{...defaults}
				isOpen
				side={side}
				size={size}
				overlayBelow={overlayBelow}
				onClose={ignoreClose}
				onWidthChange={isResizable ? ignoreWidthChange : undefined}
				title={label}
				footer={footer}
			>
				<p>Content of the panel.</p>
			</SidePanel>
		);
	}

	return (
		<SidePanelAside
			{...defaults}
			isOpen={false}
			isOpenSinceMount={false}
			side={side}
			size={size}
			overlayBelow={overlayBelow}
			onClose={ignoreClose}
			onExitComplete={ignoreClose}
			title={label}
			footer={footer}
		>
			<p>Content of the panel.</p>
		</SidePanelAside>
	);
}

describe('SidePanel states', () => {
	it('should show every state of the manifest as a column, closed ones included', () => {
		publishDeclaredConditions({
			conditions: [
				{ viewportWidth: 1100 },
				{ viewportWidth: 1300 },
				{ viewportWidth: 1300, motion: 'no-preference' },
			],
		});
		const { container } = render(
			<StatesGallery
				manifest={SIDE_PANEL_STATES}
				render={(state) => <PanelState state={state} />}
			/>
		);

		expect(readRenderedStateNames(container)).toEqual(
			SIDE_PANEL_STATES.states.map(({ name }) => name)
		);
		expect(
			container.querySelectorAll('aside[data-state="closed"]')
		).toHaveLength(
			SIDE_PANEL_STATES.states.filter(({ props }) => props.isOpen === false)
				.length
		);
	});

	it('should show every radius step on both sides at once', () => {
		publishDeclaredConditions({ conditions: [{ viewportWidth: 700 }] });
		const { container } = render(
			<StatesGallery
				manifest={SIDE_PANEL_RADIUS_STATES}
				render={(state) => <PanelState state={state} />}
			/>
		);

		expect(readRenderedStateNames(container)).toEqual(
			SIDE_PANEL_RADIUS_STATES.states.map(({ name }) => name)
		);
		expect(screen.getAllByRole('complementary')).toHaveLength(
			SIDE_PANEL_RADIUS_STATES.states.length
		);
	});

	it('should keep a closing column mounted and inert while its exit is held', () => {
		publishDeclaredConditions({
			conditions: [{ viewportWidth: 1300, motion: 'no-preference' }],
		});
		const { container } = render(
			<PanelState state={{ label: 'closing', isOpen: false }} />
		);

		const panel = container.querySelector('aside');

		expect(panel).toHaveAttribute('data-state', 'closed');
		expect(panel).toHaveAttribute('inert');
	});

	it('should show a resizable left column below each overlay breakpoint', () => {
		publishDeclaredConditions({ conditions: [{ viewportWidth: 1300 }] });
		render(
			<>
				{(['lg', 'xl'] as const).map((overlayBelow) => (
					<PanelState
						key={overlayBelow}
						state={{
							label: `left resizable below ${overlayBelow}`,
							side: 'left',
							overlayBelow,
							isResizable: true,
						}}
					/>
				))}
			</>
		);

		expect(
			screen.getByRole('complementary', { name: 'left resizable below lg' })
		).toBeInTheDocument();
		expect(
			screen.getByRole('complementary', { name: 'left resizable below xl' })
		).toBeInTheDocument();
	});
});
