import { useState } from 'react';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';
import { Input } from '#components/input/input';

export function CenteredExample() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open sheet</Button>
			<BottomSheet
				title="Edit entry"
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				wideLayout="center"
				footer={<Button fullWidth>Save</Button>}
			>
				<Input label="Score" />
			</BottomSheet>
		</>
	);
}
