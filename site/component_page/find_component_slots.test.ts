import { describe, expect, it } from 'vitest';

import {
	findComponentSlots,
	findComponentTokens,
} from '#site/component_page/find_component_slots.ts';
import type { ThemeReference } from '#theme/reference/theme_reference_types.ts';

describe('findComponentSlots', () => {
	it('should keep the component and its parts, not its namesakes', () => {
		const slots = ['button', 'button-spinner', 'icon-button', 'buttons'];

		expect(findComponentSlots(slots, 'button')).toEqual([
			'button',
			'button-spinner',
		]);
	});
});

describe('findComponentTokens', () => {
	it('should keep the tokens of the slots and the hooks that name the component', () => {
		const reference = {
			sections: [
				{
					tokens: [
						{ name: '--ms-color-primary', slots: ['button'] },
						{ name: '--ms-color-toast', slots: ['toast'] },
					],
				},
			],
			hookGroups: [
				{ component: 'Button, IconButton', hooks: [{ name: '--ms-a' }] },
				{ component: 'IconButton', hooks: [{ name: '--ms-b' }] },
			],
		} as unknown as ThemeReference;

		expect(findComponentTokens(reference, ['button'], 'Button')).toEqual({
			tokens: [{ name: '--ms-color-primary', slots: ['button'] }],
			hooks: [{ name: '--ms-a' }],
		});
	});
});
