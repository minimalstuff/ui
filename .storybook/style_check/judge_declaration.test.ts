import { describe, expect, test } from 'vitest';

import {
	judgeDeclaration,
	type DeclarationEvidence,
} from '#storybook/style_check/judge_declaration.ts';

function buildEvidence(
	overrides: Partial<DeclarationEvidence>
): DeclarationEvidence {
	return {
		property: 'color',
		authoredValue: 'var(--ms-color-ink)',
		defaultValue: 'red',
		probeValue: 'blue',
		runtimeTokens: new Set(['--ms-keyboard-inset']),
		isOverriddenLocally: false,
		...overrides,
	};
}

describe('judgeDeclaration', () => {
	test('should call a value that follows the probe themed', () => {
		expect(judgeDeclaration(buildEvidence({}))).toBe('themed');
	});

	test('should flag a literal colour that ignores the probe as hard-coded', () => {
		const verdict = judgeDeclaration(
			buildEvidence({
				authoredValue: '#ff0000',
				defaultValue: 'red',
				probeValue: 'red',
			})
		);

		expect(verdict).toBe('hard-coded');
	});

	test('should accept an admitted constant that ignores the probe', () => {
		const verdict = judgeDeclaration(
			buildEvidence({
				authoredValue: 'transparent',
				defaultValue: 'rgba(0, 0, 0, 0)',
				probeValue: 'rgba(0, 0, 0, 0)',
			})
		);

		expect(verdict).toBe('constant');
	});

	test('should flag a token that has no effect', () => {
		const verdict = judgeDeclaration(
			buildEvidence({ defaultValue: 'red', probeValue: 'red' })
		);

		expect(verdict).toBe('token-without-effect');
	});

	test('should not blame a token the element sets itself', () => {
		const verdict = judgeDeclaration(
			buildEvidence({
				defaultValue: 'red',
				probeValue: 'red',
				isOverriddenLocally: true,
			})
		);

		expect(verdict).toBe('overridden');
	});

	test('should accept a declaration that reads only a runtime variable', () => {
		const verdict = judgeDeclaration(
			buildEvidence({
				property: 'height',
				authoredValue: 'calc(100dvh - var(--ms-keyboard-inset,0px))',
				defaultValue: '900px',
				probeValue: '900px',
			})
		);

		expect(verdict).toBe('constant');
	});

	test('should treat a zero spacing step as the constant 0', () => {
		const verdict = judgeDeclaration(
			buildEvidence({
				property: 'min-width',
				authoredValue: 'calc(var(--ms-spacing) * 0)',
				defaultValue: '0px',
				probeValue: '0px',
			})
		);

		expect(verdict).toBe('constant');
	});

	test('should leave a layout property alone', () => {
		const verdict = judgeDeclaration(
			buildEvidence({ property: 'display', authoredValue: 'flex' })
		);

		expect(verdict).toBe('structural');
	});

	test('should report a property the classification does not know', () => {
		const verdict = judgeDeclaration(buildEvidence({ property: 'made-up' }));

		expect(verdict).toBe('unclassified');
	});
});
