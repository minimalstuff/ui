import { useState } from 'react';

import { AccessibilityPanel } from '#site/component_page/accessibility/accessibility_panel.tsx';
import { StateGrid } from '#site/component_page/state_grid.tsx';
import type { RegisteredDocs } from '#site/docs_format.ts';
import type { TestGroup } from '#site/plugins/docs_data_types.ts';

type StatesPanelProps = {
	docs: RegisteredDocs;
	testGroups: readonly TestGroup[];
};

export function StatesPanel({ docs, testGroups }: Readonly<StatesPanelProps>) {
	const [container, setContainer] = useState<HTMLElement | null>(null);

	return (
		<div className="flex flex-col gap-6">
			<p className="m-0 text-sm text-[var(--ms-color-ink-muted)]">
				From the state manifest of the component. Hover, press and focus them
				with your pointer or keyboard.
			</p>
			<StateGrid docs={docs} listRef={setContainer} />
			<AccessibilityPanel
				docs={docs}
				container={container}
				testGroups={testGroups}
			/>
		</div>
	);
}
