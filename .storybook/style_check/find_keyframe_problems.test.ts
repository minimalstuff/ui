import { expect, test } from 'vitest';

import { findKeyframeProblems } from '#storybook/style_check/find_keyframe_problems.ts';

function declare(property: string, value: string) {
	return { keyframes: 'ms-demo', step: '0%', property, value };
}

test('should accept a keyframe that reads a token', () => {
	const problems = findKeyframeProblems([
		declare('transform', 'translateY(var(--ms-enter-offset))'),
	]);

	expect(problems).toEqual([]);
});

test('should accept an admitted constant of the property class', () => {
	const problems = findKeyframeProblems([
		declare('opacity', '0'),
		declare('transform', 'none'),
	]);

	expect(problems).toEqual([]);
});

test('should reject a colour written in the keyframe', () => {
	const problems = findKeyframeProblems([
		declare('background-color', '#ff0000'),
	]);

	expect(problems).toEqual([
		'@keyframes ms-demo 0% { background-color: #ff0000 }: hard-coded color',
	]);
});

test('should reject a free length in the keyframe', () => {
	const problems = findKeyframeProblems([declare('padding-top', '12px')]);

	expect(problems).toEqual([
		'@keyframes ms-demo 0% { padding-top: 12px }: hard-coded spacing',
	]);
});

test('should ignore a structural property', () => {
	const problems = findKeyframeProblems([declare('display', 'block')]);

	expect(problems).toEqual([]);
});

test('should report a property the classification does not know', () => {
	const problems = findKeyframeProblems([declare('--made-up', '1')]);

	expect(problems).toEqual([
		'@keyframes ms-demo 0% { --made-up: 1 }: unclassified property',
	]);
});

test('should accept the listed endpoint of a library keyframes', () => {
	const problems = findKeyframeProblems([
		{
			keyframes: 'ms-toast-timer',
			step: 'to',
			property: 'transform',
			value: 'scaleX(0)',
		},
	]);

	expect(problems).toEqual([]);
});
