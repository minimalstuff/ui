import { afterEach, describe, expect, test } from 'vitest';

import { readExitTimeMs } from '#components/shared/read_exit_time';

function createElement(style: Readonly<Record<string, string>>): HTMLElement {
	const element = document.createElement('div');
	Object.assign(element.style, style);
	document.body.append(element);
	return element;
}

afterEach(() => {
	document.body.replaceChildren();
});

describe('readExitTimeMs', () => {
	test('should be 0 when nothing is transitioned or animated', () => {
		expect(readExitTimeMs(createElement({}))).toBe(0);
	});

	test('should add the delay to the duration', () => {
		const element = createElement({
			transitionProperty: 'opacity',
			transitionDuration: '200ms',
			transitionDelay: '50ms',
		});
		expect(readExitTimeMs(element)).toBe(250);
	});

	test('should take the longest of several transitioned properties', () => {
		const element = createElement({
			transitionProperty: 'opacity, transform',
			transitionDuration: '150ms, .4s',
		});
		expect(readExitTimeMs(element)).toBe(400);
	});

	test('should cycle a short duration list over the property list', () => {
		const element = createElement({
			transitionProperty: 'opacity, transform, color',
			transitionDuration: '100ms, 300ms',
		});
		expect(readExitTimeMs(element)).toBe(300);
	});

	test('should ignore a duration whose property is none', () => {
		const element = createElement({
			transitionProperty: 'none',
			transitionDuration: '200ms',
		});
		expect(readExitTimeMs(element)).toBe(0);
	});

	test('should count an animation as long as its duration plus delay', () => {
		const element = createElement({
			animationName: 'fade',
			animationDuration: '300ms',
			animationDelay: '100ms',
		});
		expect(readExitTimeMs(element)).toBe(400);
	});

	test('should be 0 for an element that is not rendered', () => {
		const element = createElement({
			display: 'none',
			transitionProperty: 'opacity',
			transitionDuration: '200ms',
		});
		expect(readExitTimeMs(element)).toBe(0);
	});
});
