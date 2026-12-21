import type { CSSProperties } from 'react';

import { MixedBar } from '#components/tab_bar/examples/mixed_bar.example';

const GLASS_HOOKS = {
	'--ms-tab-bar-bg':
		'color-mix(in oklab, var(--ms-color-surface-overlay) 90%, transparent)',
	'--ms-tab-bar-backdrop-filter': 'blur(14px)',
} as CSSProperties;

export function GlassExample() {
	return (
		<div style={GLASS_HOOKS}>
			<MixedBar label="Main, glass" />
		</div>
	);
}
