import { useRef, useState } from 'react';

import { Button } from '#components/button/button';
import { SidePanel } from '#components/side_panel/side_panel';

type ReturnFocusExampleProps = Readonly<{ startsOpen?: boolean }>;

export function ReturnFocusExample({
	startsOpen = false,
}: ReturnFocusExampleProps) {
	const [isOpen, setIsOpen] = useState(startsOpen);
	const openerRef = useRef<HTMLButtonElement>(null);

	return (
		<div
			className="flex h-96 overflow-hidden rounded-lg border"
			style={{ contain: 'layout' }}
		>
			<div className="min-w-0 flex-1 p-4">
				{!isOpen && (
					<Button ref={openerRef} onClick={() => setIsOpen(true)}>
						Show details
					</Button>
				)}
			</div>
			<SidePanel
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				title="Details"
				focusOnOpen
				returnFocusRef={openerRef}
				panelClassName="!h-full"
			>
				Status: Active
			</SidePanel>
		</div>
	);
}
