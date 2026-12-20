import { describe, expect, it } from 'vitest';

import { reflowDescription } from '#site/component_page/reflow_description.ts';

describe('reflowDescription', () => {
	it('should join wrapped lines and keep paragraphs and lists apart', () => {
		const description =
			'First line\nwraps.\n\nThen:\n- one item\n  that wraps\n- another';

		expect(reflowDescription(description)).toEqual([
			{ kind: 'paragraph', text: 'First line wraps.' },
			{ kind: 'paragraph', text: 'Then:' },
			{ kind: 'list', items: ['one item that wraps', 'another'] },
		]);
	});
});
