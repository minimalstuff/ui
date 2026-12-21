import { useState, type ReactNode } from 'react';

import { Button } from '#components/button/button';
import { Drawer } from '#components/drawer/drawer';
import type { DrawerState } from '#components/drawer/drawer.states';

const DEFAULT_LABEL = 'Settings';

type DrawerTriggerProps = Readonly<Partial<DrawerState>> & {
	children?: ReactNode;
};

/** A button that opens a `Drawer` with the props of a docs state: the playground, the state gallery and the browser tests all open it the same way. */
export function DrawerTrigger({
	label = DEFAULT_LABEL,
	hasFooter = false,
	isDismissible = true,
	isResizable = false,
	children = 'Content of the drawer.',
	...defaults
}: DrawerTriggerProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [width, setWidth] = useState<number>();
	const shownWidth = width === undefined ? 'default' : `${width} pixels`;

	return (
		<>
			<Button aria-haspopup="dialog" onClick={() => setIsOpen(true)}>
				Open drawer
			</Button>
			<Drawer
				{...defaults}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				title={label}
				dismissible={isDismissible}
				footer={hasFooter ? <Button>Save</Button> : undefined}
				width={width}
				onWidthChange={isResizable ? setWidth : undefined}
			>
				{isResizable && (
					<p style={{ marginBottom: '1rem' }}>Width: {shownWidth}</p>
				)}
				{children}
			</Drawer>
		</>
	);
}
