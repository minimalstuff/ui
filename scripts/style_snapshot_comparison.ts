import path from 'node:path';

import { areEquivalentStyleValues } from '#node-scripts/are_equivalent_colors.ts';
import {
	FORCED_STATES,
	STYLE_TARGETS,
	type ForcedState,
	type SnapshotEntry,
	type StoryLocation,
	type StorySnapshot,
	type StyleTarget,
} from '#node-scripts/style_snapshot_types.ts';

type SnapshotState = 'rest' | ForcedState;

type PresenceKind =
	| 'story-only-in-base'
	| 'story-only-in-head'
	| 'element-only-in-base'
	| 'element-only-in-head';

type PresenceDifference = StoryLocation & {
	readonly kind: PresenceKind;
	readonly elementPath?: string;
};

type PropertyDifference = StoryLocation & {
	readonly kind: 'property';
	readonly elementPath: string;
	readonly state: SnapshotState;
	readonly target: StyleTarget;
	readonly property: string;
	readonly before: string | undefined;
	readonly after: string | undefined;
};

export type Difference = PresenceDifference | PropertyDifference;

/**
 * An expected difference. `reason` is mandatory; every other field narrows the
 * match. `null` for `before` or `after` means the property is absent there.
 */
export type AllowlistEntry = {
	readonly storyFile?: string;
	/** Covers presence differences of this kind (an element added or removed) in the story files. */
	readonly kind?: PresenceKind;
	readonly property?: string;
	readonly before?: string | null;
	readonly after?: string | null;
	readonly reason: string;
};

type StoryPair = {
	readonly location: StoryLocation;
	readonly base: StorySnapshot;
	readonly head: StorySnapshot;
};

type ElementLocation = StoryLocation & { readonly elementPath: string };

const ALL_STATES: readonly SnapshotState[] = ['rest', ...FORCED_STATES];

function buildStoryKey(location: StoryLocation): string {
	return [location.instance, location.storyFile, location.story].join('\0');
}

function locationOf(entry: SnapshotEntry): StoryLocation {
	return {
		instance: entry.instance,
		storyFile: entry.storyFile,
		story: entry.story,
	};
}

function readValue(
	snapshot: StorySnapshot,
	state: SnapshotState,
	elementPath: string,
	target: StyleTarget,
	property: string
): string | undefined {
	const restValue = snapshot.rest[elementPath]?.[target]?.[property];
	if (state === 'rest') return restValue;
	return (
		snapshot.states[state]?.[elementPath]?.[target]?.[property] ?? restValue
	);
}

function listPropertyNames(
	snapshots: readonly StorySnapshot[],
	state: SnapshotState,
	elementPath: string,
	target: StyleTarget
): string[] {
	const names = snapshots.flatMap((snapshot) => {
		const styles =
			state === 'rest' ? snapshot.rest : (snapshot.states[state] ?? {});
		return Object.keys(styles[elementPath]?.[target] ?? {});
	});
	return [...new Set(names)];
}

function comparePropertiesOfTarget(
	pair: StoryPair,
	elementPath: string,
	state: SnapshotState,
	target: StyleTarget
): PropertyDifference[] {
	const propertyNames = listPropertyNames(
		[pair.base, pair.head],
		state,
		elementPath,
		target
	);
	return propertyNames.flatMap((property) => {
		const before = readValue(pair.base, state, elementPath, target, property);
		const after = readValue(pair.head, state, elementPath, target, property);
		if (before === after) return [];
		if (
			before !== undefined &&
			after !== undefined &&
			areEquivalentStyleValues(before, after)
		) {
			return [];
		}
		return [
			{
				...pair.location,
				kind: 'property' as const,
				elementPath,
				state,
				target,
				property,
				before,
				after,
			},
		];
	});
}

function compareElement(
	pair: StoryPair,
	elementPath: string
): PropertyDifference[] {
	return ALL_STATES.flatMap((state) =>
		STYLE_TARGETS.flatMap((target) =>
			comparePropertiesOfTarget(pair, elementPath, state, target)
		)
	);
}

function listElementPresenceDifferences(
	pair: StoryPair
): readonly [PresenceDifference[], string[]] {
	const basePaths = new Set(Object.keys(pair.base.rest));
	const headPaths = new Set(Object.keys(pair.head.rest));
	const location = (elementPath: string): ElementLocation => ({
		...pair.location,
		elementPath,
	});
	const onlyInBase = [...basePaths]
		.filter((elementPath) => !headPaths.has(elementPath))
		.map((elementPath) => ({
			...location(elementPath),
			kind: 'element-only-in-base' as const,
		}));
	const onlyInHead = [...headPaths]
		.filter((elementPath) => !basePaths.has(elementPath))
		.map((elementPath) => ({
			...location(elementPath),
			kind: 'element-only-in-head' as const,
		}));
	const sharedPaths = [...basePaths].filter((elementPath) =>
		headPaths.has(elementPath)
	);
	return [[...onlyInBase, ...onlyInHead], sharedPaths];
}

function compareStory(pair: StoryPair): Difference[] {
	const [presenceDifferences, sharedPaths] =
		listElementPresenceDifferences(pair);
	const stateDifferences = sharedPaths.flatMap((elementPath) =>
		compareElement(pair, elementPath)
	);
	return [...presenceDifferences, ...stateDifferences];
}

function indexByStory(
	entries: readonly SnapshotEntry[]
): Map<string, SnapshotEntry> {
	return new Map(entries.map((entry) => [buildStoryKey(entry), entry]));
}

/** Compares two snapshot sets: stories and elements on one side only, then every property difference. */
export function compareSnapshotSets(
	baseEntries: readonly SnapshotEntry[],
	headEntries: readonly SnapshotEntry[]
): Difference[] {
	const baseByStory = indexByStory(baseEntries);
	const headByStory = indexByStory(headEntries);
	const differences: Difference[] = [];
	for (const [key, base] of baseByStory) {
		const head = headByStory.get(key);
		if (!head) {
			differences.push({ ...locationOf(base), kind: 'story-only-in-base' });
			continue;
		}
		const pair = {
			location: locationOf(base),
			base: base.snapshot,
			head: head.snapshot,
		};
		differences.push(...compareStory(pair));
	}
	for (const [key, head] of headByStory) {
		if (baseByStory.has(key)) continue;
		differences.push({ ...locationOf(head), kind: 'story-only-in-head' });
	}
	return differences;
}

function isPropertyDifference(
	difference: Difference
): difference is PropertyDifference {
	return difference.kind === 'property';
}

function matchesStoryFile(
	entry: AllowlistEntry,
	difference: Difference
): boolean {
	if (entry.storyFile === undefined) return true;
	return path.matchesGlob(difference.storyFile, entry.storyFile);
}

function matchesValue(
	expected: string | null | undefined,
	actual: string | undefined
): boolean {
	if (expected === undefined) return true;
	if (expected === null) return actual === undefined;
	return expected === actual;
}

function matchesPropertyFields(
	entry: AllowlistEntry,
	difference: PropertyDifference
): boolean {
	if (entry.property !== undefined && entry.property !== difference.property) {
		return false;
	}
	if (!matchesValue(entry.before, difference.before)) return false;
	return matchesValue(entry.after, difference.after);
}

function hasPropertyFields(entry: AllowlistEntry): boolean {
	return (
		entry.property !== undefined ||
		entry.before !== undefined ||
		entry.after !== undefined
	);
}

function isCoveredByEntry(
	entry: AllowlistEntry,
	difference: Difference
): boolean {
	if (!matchesStoryFile(entry, difference)) return false;
	if (!isPropertyDifference(difference)) {
		return entry.kind === difference.kind && !hasPropertyFields(entry);
	}
	return entry.kind === undefined && matchesPropertyFields(entry, difference);
}

/** A presence difference is only covered by an entry that names its kind and no property, before or after. */
export function isAllowed(
	difference: Difference,
	allowlist: readonly AllowlistEntry[]
): boolean {
	return allowlist.some((entry) => isCoveredByEntry(entry, difference));
}

export type SnapshotSummary = {
	readonly total: number;
	readonly byStoryFile: Readonly<Record<string, number>>;
	readonly byProperty: Readonly<Record<string, number>>;
};

function countBy(
	differences: readonly Difference[],
	readKey: (difference: Difference) => string
): Record<string, number> {
	const counts: Record<string, number> = {};
	for (const difference of differences) {
		const key = readKey(difference);
		counts[key] = (counts[key] ?? 0) + 1;
	}
	return counts;
}

function readPropertyKey(difference: Difference): string {
	return isPropertyDifference(difference)
		? difference.property
		: difference.kind;
}

export function summarizeDifferences(
	differences: readonly Difference[]
): SnapshotSummary {
	return {
		total: differences.length,
		byStoryFile: countBy(differences, (difference) => difference.storyFile),
		byProperty: countBy(differences, readPropertyKey),
	};
}
