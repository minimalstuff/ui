import { describe, expect, it } from 'vitest';

import { summarizeAxeResults } from '#site/component_page/accessibility/summarize_axe_results.ts';

function createStateElement(stateName: string): Element {
	const state = document.createElement('li');
	state.setAttribute('data-ms-state', stateName);
	return state.appendChild(document.createElement('button'));
}

describe('summarizeAxeResults', () => {
	it('should name the states each rule pointed at, once', () => {
		const element = createStateElement('primary loading');
		const rule = {
			id: 'button-name',
			help: 'Buttons must have a name',
			nodes: [{ element }, { element }],
		};

		const report = summarizeAxeResults({
			passes: [rule],
			violations: [rule],
			incomplete: [],
		});

		expect(report).toEqual({
			passedRules: 1,
			violations: [
				{
					ruleId: 'button-name',
					help: 'Buttons must have a name',
					states: ['primary loading'],
				},
			],
			toReview: [],
		});
	});
});
