import { useState } from 'react';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';

export function ActionSheetExample() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open sheet</Button>
			<BottomSheet
				title="Share"
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				height="auto"
			>
				<div className="flex flex-col gap-2">
					<Button variant="subtle" color="neutral">
						Copy link
					</Button>
					<Button variant="subtle" color="neutral">
						Send by email
					</Button>
					<Button variant="subtle" color="neutral">
						Download
					</Button>
				</div>
			</BottomSheet>
		</>
	);
}
