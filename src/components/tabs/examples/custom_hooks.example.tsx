import type { CSSProperties } from 'react';

import { Badge } from '#components/badge/badge';
import { PanelText } from '#components/tabs/examples/panel_text.example';
import { Tabs } from '#components/tabs/tabs';

const CUSTOM_TAB_HOOKS = {
	'--ms-tabs-active-color': 'var(--ms-color-success-ink)',
	'--ms-tabs-idle-color': 'var(--ms-color-ink-muted)',
	'--ms-tabs-indicator-color': 'var(--ms-color-warning)',
	'--ms-tabs-min-height': '3rem',
} as CSSProperties;

const ITEMS = [
	{
		title: 'Watching',
		icon: 'i-mdi-play',
		badge: (
			<Badge shape="count" color="neutral">
				12
			</Badge>
		),
		content: <PanelText text="Series being watched." />,
	},
	{
		title: 'Completed',
		icon: 'i-mdi-check',
		content: <PanelText text="Finished series." />,
	},
];

export function CustomHooksExample() {
	return (
		<div className="w-96" style={CUSTOM_TAB_HOOKS}>
			<Tabs aria-label="Custom hooks tabs" items={ITEMS} />
		</div>
	);
}
