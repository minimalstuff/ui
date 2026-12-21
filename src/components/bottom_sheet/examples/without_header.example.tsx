import { useState } from 'react';

import {
	BottomSheet,
	type BottomSheetCloseReason,
} from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';

export function WithoutHeaderExample() {
	const [isOpen, setIsOpen] = useState(false);
	const [closeReason, setCloseReason] = useState<BottomSheetCloseReason>();

	const close = (reason: BottomSheetCloseReason) => {
		setCloseReason(reason);
		setIsOpen(false);
	};

	return (
		<div className="flex flex-col items-center gap-2">
			<Button onClick={() => setIsOpen(true)}>Open sheet</Button>
			<output className="text-sm">
				{closeReason ? `Closed by: ${closeReason}` : 'Not closed yet'}
			</output>
			<BottomSheet
				isOpen={isOpen}
				onClose={close}
				aria-label="Media actions"
				handleLabel="Close the actions"
			>
				<div className="flex flex-col gap-2 pt-1">
					<p className="font-semibold">A title the content draws</p>
					<Button variant="subtle" color="neutral">
						Add to list
					</Button>
					<Button variant="subtle" color="neutral">
						Share
					</Button>
				</div>
			</BottomSheet>
		</div>
	);
}
