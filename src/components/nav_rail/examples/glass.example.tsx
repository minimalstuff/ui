import type { CSSProperties } from 'react';

import { DemoRail } from '#components/nav_rail/examples/demo_rail.example';

const GLASS_HOOKS = {
	'--ms-nav-rail-bg':
		'color-mix(in oklab, var(--ms-color-surface-overlay) 60%, transparent)',
	'--ms-nav-rail-backdrop-filter': 'blur(14px)',
	background:
		'linear-gradient(135deg, var(--ms-color-primary), var(--ms-color-success))',
} as CSSProperties;

export function GlassExample() {
	return (
		<div style={GLASS_HOOKS}>
			<DemoRail label="Primary, glass" />
		</div>
	);
}
