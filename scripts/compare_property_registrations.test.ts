import { expect, test } from 'vitest';

import type { PropertyRegistration } from '#scripts/collect_stylesheet_facts';
import {
	compareUnRegistrations,
	listUnRegistrations,
} from '#scripts/compare_property_registrations';

function buildRegistration(
	overrides: Partial<PropertyRegistration> = {}
): PropertyRegistration {
	return {
		name: '--un-shadow',
		syntax: '"*"',
		inherits: 'false',
		initialValue: '0 0 #0000',
		...overrides,
	};
}

test('should keep the --un-* registrations only, sorted by name', () => {
	const registrations = [
		buildRegistration({ name: '--un-translate-x' }),
		buildRegistration({ name: '--ms-other' }),
		buildRegistration({ name: '--un-scale-x' }),
	];

	expect(listUnRegistrations(registrations).map(({ name }) => name)).toEqual([
		'--un-scale-x',
		'--un-translate-x',
	]);
});

test('should report nothing when the registrations match the snapshot', () => {
	expect(
		compareUnRegistrations([buildRegistration()], [buildRegistration()])
	).toEqual([]);
});

test('should report a registration that was added, removed or changed', () => {
	const snapshot = [
		buildRegistration({ name: '--un-a' }),
		buildRegistration({ name: '--un-b', initialValue: '0' }),
	];
	const current = [
		buildRegistration({ name: '--un-b', initialValue: '1' }),
		buildRegistration({ name: '--un-c' }),
	];

	expect(compareUnRegistrations(snapshot, current)).toEqual([
		expect.stringContaining('changed: --un-b'),
		expect.stringContaining('added: --un-c'),
		expect.stringContaining('removed: --un-a'),
	]);
});
