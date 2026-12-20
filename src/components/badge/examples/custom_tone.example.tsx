import type { CSSProperties } from 'react';

import { Badge } from '#components/badge/badge';

const CUSTOM_TONE = {
	'--ms-badge-bg': 'rgb(109, 40, 217)',
	'--ms-badge-color': 'rgb(255, 255, 255)',
	'--ms-badge-border-color': 'rgb(76, 29, 149)',
} as CSSProperties;

export function CustomToneExample() {
	return (
		<div className="flex items-center gap-2">
			<Badge style={CUSTOM_TONE}>Suggested</Badge>
			<Badge style={CUSTOM_TONE} shape="count" variant="solid" color="danger">
				4
			</Badge>
		</div>
	);
}
