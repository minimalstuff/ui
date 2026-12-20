import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { buildDocsData } from '#site/plugins/build_docs_data.ts';
import { PropsTypeNotFoundError } from '#site/plugins/extract_component_props.ts';
import { ConflictingPropDefaultsError } from '#site/plugins/find_prop_defaults.ts';

const COMPONENT = `
type NativeProps = import('../../../native.js').NativeProps;

export type ToneChipProps = NativeProps & {
	/** Colour intent. */
	tone?: 'calm' | 'loud';
	label: string;
	/** Draws a border. */
	outlined?: boolean | undefined;
};

export function ToneChip({ tone = 'calm', label, outlined = false }: ToneChipProps) {
	return [tone, label, outlined];
}
`;

const CHANGELOG = `
## [Unreleased]

### Added

- \`ToneChip\` has a \`tone\`
  prop.
- \`ToneChipGroup\` is new.
`;

let rootDirectory: string;

function writeFixture(file: string, content: string): void {
	const target = path.join(rootDirectory, file);
	mkdirSync(path.dirname(target), { recursive: true });
	writeFileSync(target, content);
}

beforeEach(() => {
	rootDirectory = mkdtempSync(path.join(tmpdir(), 'docs-data-'));
	writeFixture(
		'tsconfig.app.json',
		JSON.stringify({ compilerOptions: { strict: true, noEmit: true } })
	);
	writeFixture('native.d.ts', 'export type NativeProps = { title?: string };');
	writeFixture('CHANGELOG.md', CHANGELOG);
	writeFixture('src/components/tone_chip/tone_chip.tsx', COMPONENT);
	writeFixture('src/components/tone_chip/tone_chip.docs.tsx', '');
});

afterEach(() => {
	rmSync(rootDirectory, { recursive: true, force: true });
});

describe('buildDocsData', () => {
	it('should describe the props the library declares, with type, default and JSDoc', () => {
		expect(buildDocsData(rootDirectory).ToneChip.props).toEqual([
			{
				name: 'tone',
				type: "'calm' | 'loud'",
				defaultValue: "'calm'",
				description: 'Colour intent.',
				isRequired: false,
			},
			{
				name: 'label',
				type: 'string',
				description: '',
				isRequired: true,
			},
			{
				name: 'outlined',
				type: 'boolean',
				defaultValue: 'false',
				description: 'Draws a border.',
				isRequired: false,
			},
		]);
	});

	it('should list the changelog entries that name the component', () => {
		expect(buildDocsData(rootDirectory).ToneChip.history).toEqual([
			{
				version: 'Unreleased',
				kind: 'Added',
				text: '`ToneChip` has a `tone` prop.',
			},
		]);
	});

	it('should read the test titles of the test files named after the component', () => {
		writeFixture(
			'src/components/tone_chip/tone_chip.test.tsx',
			"describe('ToneChip', () => { it('should render', () => {}); });"
		);
		writeFixture(
			'src/components/tone_chip/other.test.tsx',
			"it('should be ignored', () => {});"
		);

		expect(buildDocsData(rootDirectory).ToneChip.testGroups).toEqual([
			{ title: 'ToneChip', tests: ['should render'] },
		]);
	});

	it('should fail when the component does not export its props type', () => {
		writeFixture(
			'src/components/tone_chip/tone_chip.tsx',
			'export const ToneChip = () => null;'
		);

		expect(() => buildDocsData(rootDirectory)).toThrow(PropsTypeNotFoundError);
	});

	it('should fail when two files of the folder give a prop different defaults', () => {
		writeFixture(
			'src/components/tone_chip/tone_chip.tsx',
			`import { drawChip } from './draw_chip.js';
			export type ToneChipProps = { tone?: string };
			export function ToneChip({ tone = 'calm' }: ToneChipProps) {
				return drawChip({ tone });
			}`
		);
		writeFixture(
			'src/components/tone_chip/draw_chip.ts',
			`export function drawChip({ tone = 'loud' }: { tone?: string }) {
				return tone;
			}`
		);

		expect(() => buildDocsData(rootDirectory)).toThrow(
			ConflictingPropDefaultsError
		);
	});
});
