import { expect, test } from 'vitest';

import {
	collectStylesheetFacts,
	listSelectorClassNames,
} from '#scripts/collect_stylesheet_facts';

test('should unescape the class names of a selector, variants and brackets included', () => {
	expect(
		listSelectorClassNames(
			'.hover\\:ms-bg-primary-hover:hover, .group-\\[\\:hover\\]\\:ms-p-2'
		)
	).toEqual(['hover:ms-bg-primary-hover', 'group-[:hover]:ms-p-2']);
});

test('should ignore the attribute selectors of a selector', () => {
	expect(listSelectorClassNames('.ms-input[data-state=a.b]')).toEqual([
		'ms-input',
	]);
});

test('should collect declarations, registrations, keyframes and classes', () => {
	const facts = collectStylesheetFacts(`
@property --un-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}
@keyframes ms-spin{from{transform:rotate(0deg)}}
:where(:root){--ms-spacing:.25rem}
.ms-p-2{padding:calc(var(--ms-spacing) * 2)}
`);

	expect(facts.registrations).toEqual([
		{
			name: '--un-shadow',
			syntax: '"*"',
			inherits: 'false',
			initialValue: '0 0 #0000',
		},
	]);
	expect(facts.keyframeNames).toEqual(['ms-spin']);
	expect(facts.classNames).toEqual(['ms-p-2']);
	expect(
		facts.declarations.find((declaration) => declaration.property === 'padding')
	).toMatchObject({
		value: 'calc(var(--ms-spacing) * 2)',
		isStyledByClass: true,
		isInTokenPreflight: false,
	});
});

test('should mark the token preflight and the rules without a class as not styled by a class', () => {
	const facts = collectStylesheetFacts(`
:where(:root){--ms-spacing:.25rem}
:where(.dark){--ms-color-scheme:dark}
html{line-height:1.5}
`);

	expect(
		facts.declarations.map((declaration) => declaration.isStyledByClass)
	).toEqual([false, false, false]);
	expect(
		facts.declarations.map((declaration) => declaration.isInTokenPreflight)
	).toEqual([true, true, false]);
});
