import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '#components/button/button';
import { SidePanel } from '#components/side_panel/side_panel';
import { SIDE_PANEL_STATES } from '#components/side_panel/side_panel.states';
import { SIDE_PANEL_RADIUS_STATES } from '#components/side_panel/side_panel.states.radius';
import { SidePanelAside } from '#components/side_panel/side_panel_aside';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

type SidePanelStateProps = (typeof SIDE_PANEL_STATES.states)[number]['props'];

function ignoreClose(): void {}

function ignoreWidthChange(): void {}

function PanelState({ state }: Readonly<{ state: SidePanelStateProps }>) {
	const {
		label,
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

const meta = {
	title: 'Components/SidePanel/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={SIDE_PANEL_STATES}
			render={(state) => <PanelState state={state} />}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, SIDE_PANEL_STATES),
};

export const RadiusSteps: Story = {
	parameters: { styleCheck: { conditions: [{ viewportWidth: 700 }] } },
	render: () => (
		<StatesGallery
			manifest={SIDE_PANEL_RADIUS_STATES}
			render={(state) => <PanelState state={state} />}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, SIDE_PANEL_RADIUS_STATES),
};

export const ClosingColumnAtWideWidth: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: {
		styleCheck: {
			conditions: [{ viewportWidth: 1300, motion: 'no-preference' }],
		},
	},
	render: () => <PanelState state={{ label: 'closing', isOpen: false }} />,
};

export const ResizableColumnsAtWideWidth: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: { styleCheck: { conditions: [{ viewportWidth: 1300 }] } },
	render: () => (
		<div className="flex gap-6">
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
		</div>
	),
};
