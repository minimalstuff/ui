import { useState, type CSSProperties } from 'react';

import { Button } from '#components/button/button';
import { SidePanel } from '#components/side_panel/side_panel';

const NARROW_WIDTH = '300px';
const FRAME_STYLE = {
	contain: 'layout',
	'--ms-side-panel-width-sm': NARROW_WIDTH,
} as CSSProperties;

export function NarrowWidthExample() {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<div
			className="flex h-96 overflow-hidden rounded-lg border"
			style={FRAME_STYLE}
		>
			<div className="min-w-0 flex-1 p-4">
				<Button onClick={() => setIsOpen(true)} disabled={isOpen}>
					Show details
				</Button>
			</div>
			<SidePanel
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				title="Details"
				size="sm"
				overlayBelow="never"
				collapseIcon="i-mdi-page-layout-sidebar-left"
				panelClassName="!h-full"
			>
				Status: Active
			</SidePanel>
		</div>
	);
}
