import { describe, expect, it } from 'vitest';

import { buildSnippet } from '#site/component_page/playground/build_snippet.ts';

const IMPORT_LINE = "import { Button } from '@minimalstuff/ui';\n\n";

describe('buildSnippet', () => {
	it('should write only what differs from the defaults', () => {
		const snippet = buildSnippet({
			componentName: 'Button',
			values: { size: 'md', color: 'danger', loading: true, children: 'Go' },
			defaults: { size: 'md', color: 'primary' },
		});

		expect(snippet).toBe(
			`${IMPORT_LINE}<Button color="danger" loading>Go</Button>`
		);
	});

	it('should put one attribute per line when the element is too long', () => {
		const snippet = buildSnippet({
			componentName: 'Button',
			values: {
				color: 'danger',
				disabledReason: 'You need the admin role to delete this project.',
				children: 'Delete',
			},
			defaults: {},
		});

		expect(snippet).toBe(
			`${IMPORT_LINE}<Button\n\tcolor="danger"\n\tdisabledReason="You need the admin role to delete this project."\n>\n\tDelete\n</Button>`
		);
	});

	it('should use expressions for text that JSX would read as code', () => {
		const snippet = buildSnippet({
			componentName: 'Button',
			values: { disabledReason: 'Say "yes"', children: '<b>' },
			defaults: {},
		});

		expect(snippet).toBe(
			`${IMPORT_LINE}<Button disabledReason={"Say \\"yes\\""}>{"<b>"}</Button>`
		);
	});
});
