import { useState, type ReactNode } from 'react';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import type { BottomSheetState } from '#components/bottom_sheet/bottom_sheet.states';
import { Button } from '#components/button/button';

const DEFAULT_LABEL = 'Comments';

export type BottomSheetTriggerProps = Readonly<Partial<BottomSheetState>> & {
	children?: ReactNode;
};

/** A button that opens a `BottomSheet` with the props of a docs state: the playground, the state gallery and the browser tests all open it the same way. */
export function BottomSheetTrigger({
	label = DEFAULT_LABEL,
	hasFooter = false,
	isDismissible = true,
	children = 'Content of the sheet.',
	...defaults
}: BottomSheetTriggerProps) {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button aria-haspopup="dialog" onClick={() => setIsOpen(true)}>
				Open sheet
			</Button>
			<BottomSheet
				{...defaults}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				title={label}
				dismissible={isDismissible}
				footer={hasFooter ? <Button>Save</Button> : undefined}
			>
				{children}
			</BottomSheet>
		</>
	);
}
