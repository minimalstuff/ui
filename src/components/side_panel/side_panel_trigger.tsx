import { useState, type ReactNode } from 'react';

import { Button } from '#components/button/button';
import { SidePanel } from '#components/side_panel/side_panel';
import type { SidePanelState } from '#components/side_panel/side_panel.states';

const DEFAULT_LABEL = 'Details';
const FRAME_ATTRIBUTE = 'data-side-panel-demo-frame';
const FRAME_RULES = [
	`[${FRAME_ATTRIBUTE}] { display: flex; height: 24rem; overflow: hidden; contain: layout; border: 1px solid var(--ms-color-border); border-radius: 0.5rem; }`,
	`[${FRAME_ATTRIBUTE}] > div:first-of-type { flex: 1; min-width: 0; padding: 1rem; }`,
	`[${FRAME_ATTRIBUTE}] [data-ms-slot="side-panel"] { height: 100%; }`,
].join('\n');

type SidePanelDemoProps = Readonly<Partial<SidePanelState>> & {
	children?: ReactNode;
};

/** The open state and the width an app keeps for its panel, reset when the control that sets the starting state changes. */
function usePanelState(startsOpen: boolean) {
	const [isOpen, setIsOpen] = useState(startsOpen);
	const [shownStartsOpen, setShownStartsOpen] = useState(startsOpen);
	const [width, setWidth] = useState<number>();

	if (shownStartsOpen !== startsOpen) {
		setShownStartsOpen(startsOpen);
		setIsOpen(startsOpen);
	}

	return { isOpen, setIsOpen, width, setWidth };
}

/** A page with its own column and a `SidePanel` beside it, inside a frame that also holds the panel when it is fixed over the page: the playground, the state gallery and the browser tests all show it the same way. */
export function SidePanelDemo({
	label = DEFAULT_LABEL,
	isOpen: startsOpen = true,
	hasFooter = false,
	hasActions = false,
	isResizable = false,
	children = 'Content of the panel.',
	...defaults
}: SidePanelDemoProps) {
	const { isOpen, setIsOpen, width, setWidth } = usePanelState(startsOpen);
	const shownWidth = width === undefined ? 'default' : `${width} pixels`;
	const direction = defaults.side === 'left' ? 'row-reverse' : 'row';

	return (
		<div {...{ [FRAME_ATTRIBUTE]: '' }} style={{ flexDirection: direction }}>
			<style>{FRAME_RULES}</style>
			<div>
				<Button onClick={() => setIsOpen(true)} disabled={isOpen}>
					Show details
				</Button>
				{isResizable && <p>Width: {shownWidth}</p>}
			</div>
			<SidePanel
				{...defaults}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				title={label}
				actions={hasActions ? <span>2 to review</span> : undefined}
				footer={hasFooter ? <Button>Save</Button> : undefined}
				width={width}
				onWidthChange={isResizable ? setWidth : undefined}
			>
				{children}
			</SidePanel>
		</div>
	);
}
