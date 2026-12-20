import { describe, expect, it } from 'vitest';

import { buildRenderProps } from '#site/component_page/playground/build_render_props.ts';
import type { AnyControl } from '#site/docs_format.ts';

const CONTROLS: readonly AnyControl[] = [
	{ kind: 'choice', prop: 'color', options: ['primary', 'danger'] },
	{ kind: 'toggle', prop: 'unstyled', disables: ['color'] },
];

describe('buildRenderProps', () => {
	it('should leave out unset values and toggles that are off', () => {
		const props = buildRenderProps(CONTROLS, {
			color: 'danger',
			unstyled: false,
			startIcon: '',
		});

		expect(props).toEqual({ color: 'danger' });
	});

	it('should leave out what a toggle that is on forbids', () => {
		const props = buildRenderProps(CONTROLS, {
			color: 'danger',
			unstyled: true,
		});

		expect(props).toEqual({ unstyled: true });
	});
});
