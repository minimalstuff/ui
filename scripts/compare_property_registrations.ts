import type { PropertyRegistration } from '#node-scripts/collect_stylesheet_facts.ts';

function describe(registration: Readonly<PropertyRegistration>): string {
	return `${registration.name} { syntax: ${registration.syntax}; inherits: ${registration.inherits}; initial-value: ${registration.initialValue ?? '(none)'} }`;
}

/** The `@property --un-*` registrations in a stable order, as the snapshot stores them. */
export function listUnRegistrations(
	registrations: readonly PropertyRegistration[]
): PropertyRegistration[] {
	return registrations
		.filter(({ name }) => name.startsWith('--un-'))
		.toSorted((left, right) => left.name.localeCompare(right.name));
}

/**
 * Differences between the registrations the stylesheet carries and the
 * snapshot: a registration added, removed or changed shifts how every
 * utility that composes through that `--un-*` variable behaves in an app.
 */
export function compareUnRegistrations(
	snapshot: readonly PropertyRegistration[],
	current: readonly PropertyRegistration[]
): string[] {
	const snapshotByName = new Map(snapshot.map((entry) => [entry.name, entry]));
	const currentByName = new Map(current.map((entry) => [entry.name, entry]));
	const differences: string[] = [];
	for (const [name, entry] of currentByName) {
		const expected = snapshotByName.get(name);
		if (!expected) differences.push(`added: ${describe(entry)}`);
		else if (describe(expected) !== describe(entry)) {
			differences.push(
				`changed: ${describe(expected)} became ${describe(entry)}`
			);
		}
	}
	for (const [name, entry] of snapshotByName) {
		if (!currentByName.has(name))
			differences.push(`removed: ${describe(entry)}`);
	}
	return differences;
}
