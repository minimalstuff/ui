import { useState } from 'react';

import { Button } from '#components/button/button';
import { Drawer } from '#components/drawer/drawer';

const PARAGRAPH_COUNT = 40;

export function LongContentExample() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open drawer</Button>
			<Drawer
				title="Settings"
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				footer={
					<>
						<Button variant="subtle" color="neutral" size="sm">
							Cancel
						</Button>
						<Button size="sm">Save</Button>
					</>
				}
			>
				{Array.from({ length: PARAGRAPH_COUNT }, (_, index) => (
					<p key={index} className="mb-4">
						Paragraph {index + 1}: Lorem ipsum dolor sit amet, consectetur
						adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
						dolore magna aliqua.
					</p>
				))}
			</Drawer>
		</>
	);
}
