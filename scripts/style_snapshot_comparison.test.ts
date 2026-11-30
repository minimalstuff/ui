import { expect, test } from 'vitest';

import {
	compareSnapshotSets,
	isAllowed,
	summarizeDifferences,
	type AllowlistEntry,
} from '#scripts/style_snapshot_comparison';
import type {
	DocumentStyles,
	SnapshotEntry,
	StorySnapshot,
} from '#scripts/style_snapshot_types';

const BUTTON_PATH = 'body > button:nth-child(1)';
const LABEL_PATH = 'body > span:nth-child(2)';

function buildEntry(
	overrides: Partial<SnapshotEntry> & { rest?: DocumentStyles } = {}
): SnapshotEntry {
	const { rest, ...entryOverrides } = overrides;
	const snapshot: StorySnapshot = overrides.snapshot ?? {
		rest: rest ?? {
			[BUTTON_PATH]: { self: { color: 'rgb(0, 0, 0)', 'font-size': '14px' } },
		},
		states: {},
	};
	return {
		instance: 'light',
		storyFile: 'src/components/button/button.stories.tsx',
		story: 'Default',
		...entryOverrides,
		snapshot,
	};
}

test('should report nothing when both snapshots are identical', () => {
	expect(compareSnapshotSets([buildEntry()], [buildEntry()])).toEqual([]);
});

test('should report the instance, story, element and values of a changed property', () => {
	const head = buildEntry({
		rest: {
			[BUTTON_PATH]: { self: { color: 'rgb(9, 9, 9)', 'font-size': '14px' } },
		},
	});

	expect(compareSnapshotSets([buildEntry()], [head])).toEqual([
		{
			instance: 'light',
			storyFile: 'src/components/button/button.stories.tsx',
			story: 'Default',
			kind: 'property',
			elementPath: BUTTON_PATH,
			state: 'rest',
			target: 'self',
			property: 'color',
			before: 'rgb(0, 0, 0)',
			after: 'rgb(9, 9, 9)',
		},
	]);
});

test('should report a property that only one side has', () => {
	const head = buildEntry({
		rest: { [BUTTON_PATH]: { self: { color: 'rgb(0, 0, 0)' } } },
	});

	const [difference] = compareSnapshotSets([buildEntry()], [head]);

	expect(difference).toMatchObject({
		property: 'font-size',
		before: '14px',
		after: undefined,
	});
});

test('should report an element present on one side only', () => {
	const head = buildEntry({
		rest: {
			[BUTTON_PATH]: { self: { color: 'rgb(0, 0, 0)', 'font-size': '14px' } },
			[LABEL_PATH]: { self: { color: 'rgb(0, 0, 0)' } },
		},
	});

	expect(compareSnapshotSets([buildEntry()], [head])).toMatchObject([
		{ kind: 'element-only-in-head', elementPath: LABEL_PATH },
	]);
});

test('should report a story present on one side only', () => {
	expect(
		compareSnapshotSets([buildEntry()], [buildEntry({ story: 'Other' })])
	).toMatchObject([
		{ kind: 'story-only-in-base', story: 'Default' },
		{ kind: 'story-only-in-head', story: 'Other' },
	]);
});

test('should report a forced-state difference against the rest value', () => {
	const base = buildEntry();
	const head = buildEntry({
		snapshot: {
			rest: base.snapshot.rest,
			states: { hover: { [BUTTON_PATH]: { self: { color: 'rgb(5, 5, 5)' } } } },
		},
	});

	expect(compareSnapshotSets([base], [head])).toMatchObject([
		{
			state: 'hover',
			property: 'color',
			before: 'rgb(0, 0, 0)',
			after: 'rgb(5, 5, 5)',
		},
	]);
});

test('should cover a difference with a matching allowlist entry', () => {
	const head = buildEntry({
		rest: {
			[BUTTON_PATH]: { self: { color: 'rgb(9, 9, 9)', 'font-size': '14px' } },
		},
	});
	const [difference] = compareSnapshotSets([buildEntry()], [head]);
	const allowlist: AllowlistEntry[] = [
		{
			storyFile: 'src/components/button/*.stories.tsx',
			property: 'color',
			after: 'rgb(9, 9, 9)',
			reason: 'button colour moved to a token',
		},
	];

	expect(difference && isAllowed(difference, allowlist)).toBe(true);
});

test('should not cover a difference when the story file or the value does not match', () => {
	const head = buildEntry({
		rest: {
			[BUTTON_PATH]: { self: { color: 'rgb(9, 9, 9)', 'font-size': '14px' } },
		},
	});
	const [difference] = compareSnapshotSets([buildEntry()], [head]);
	const allowlist: AllowlistEntry[] = [
		{ storyFile: 'src/components/badge/*', reason: 'other component' },
		{ property: 'color', after: 'rgb(1, 1, 1)', reason: 'other value' },
	];

	expect(difference && isAllowed(difference, allowlist)).toBe(false);
});

test('should group differences by story file and by property', () => {
	const head = buildEntry({
		rest: { [BUTTON_PATH]: { self: { color: 'rgb(9, 9, 9)' } } },
	});

	expect(
		summarizeDifferences(compareSnapshotSets([buildEntry()], [head]))
	).toEqual({
		total: 2,
		byStoryFile: { 'src/components/button/button.stories.tsx': 2 },
		byProperty: { color: 1, 'font-size': 1 },
	});
});

test('should match a property that is absent on one side with a null value', () => {
	const head = buildEntry({
		rest: { [BUTTON_PATH]: { self: { 'font-size': '14px' } } },
	});
	const [difference] = compareSnapshotSets([buildEntry()], [head]);
	const matching: AllowlistEntry[] = [
		{
			property: 'color',
			before: 'rgb(0, 0, 0)',
			after: null,
			reason: 'dropped',
		},
	];
	const notMatching: AllowlistEntry[] = [
		{
			property: 'color',
			before: 'rgb(0, 0, 0)',
			after: 'rgb(1, 1, 1)',
			reason: 'other',
		},
	];

	expect(difference && isAllowed(difference, matching)).toBe(true);
	expect(difference && isAllowed(difference, notMatching)).toBe(false);
});

test('should cover an added element only with an entry of its kind', () => {
	const head = buildEntry({
		rest: {
			[BUTTON_PATH]: { self: { color: 'rgb(0, 0, 0)', 'font-size': '14px' } },
			[LABEL_PATH]: { self: { color: 'rgb(0, 0, 0)' } },
		},
	});
	const [difference] = compareSnapshotSets([buildEntry()], [head]);
	const matching: AllowlistEntry[] = [
		{ kind: 'element-only-in-head', reason: 'wrapper added' },
	];
	const storyFileOnly: AllowlistEntry[] = [
		{ storyFile: 'src/components/button/*', reason: 'too broad' },
	];
	const otherKind: AllowlistEntry[] = [
		{ kind: 'element-only-in-base', reason: 'wrong kind' },
	];

	expect(difference && isAllowed(difference, matching)).toBe(true);
	expect(difference && isAllowed(difference, storyFileOnly)).toBe(false);
	expect(difference && isAllowed(difference, otherKind)).toBe(false);
});
