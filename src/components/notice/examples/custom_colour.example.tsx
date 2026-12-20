import type { CSSProperties } from 'react';

import { Button } from '#components/button/button';
import { Notice } from '#components/notice/notice';

const CUSTOM_COLOUR = {
	'--ms-notice-color': 'light-dark(#0f766e, #5eead4)',
} as CSSProperties;

export function CustomColourExample() {
	return (
		<Notice
			icon="ms-icon-help"
			style={CUSTOM_COLOUR}
			actions={
				<Button size="sm" variant="outline" color="neutral">
					Review
				</Button>
			}
		>
			3 suggestions from your assistant are waiting.
		</Notice>
	);
}
