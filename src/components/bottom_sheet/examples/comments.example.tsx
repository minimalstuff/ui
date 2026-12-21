import { useState } from 'react';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';
import { Input } from '#components/input/input';

const COMMENT_COUNT = 12;
const TALL_SHEET_CLASS = '[--ms-sheet-height:76svh]';

export function CommentsExample() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open sheet</Button>
			<BottomSheet
				title="Comments"
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				height="fixed"
				panelClassName={TALL_SHEET_CLASS}
				footer={
					<Input
						aria-label="Comment"
						placeholder="Write a comment..."
						className="w-full"
					/>
				}
			>
				<div className="space-y-3">
					{Array.from({ length: COMMENT_COUNT }, (_, index) => (
						<p
							key={index}
							className="rounded-lg bg-gray-100 p-3 dark:bg-gray-800"
						>
							Comment {index + 1}: thanks for the update, this looks good to me.
						</p>
					))}
				</div>
			</BottomSheet>
		</>
	);
}
