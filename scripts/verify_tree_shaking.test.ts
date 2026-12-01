import { expect, test } from 'vitest';

import {
	findBrokenControlProblems,
	findTreeShakingProblems,
	type ChunkDescription,
} from '#scripts/verify_tree_shaking';

const EXPECTATION = {
	exportName: 'Button',
	maximumGzipBytes: 3000,
	forbiddenDependencies: ['zustand', 'react-call', '@floating-ui/react-dom'],
};

function buildChunk(
	overrides: Partial<ChunkDescription> = {}
): ChunkDescription {
	return {
		exports: ['Button'],
		imports: ['react', 'react/jsx-runtime', 'clsx'],
		moduleIds: ['/lib/dist/components/button/button.js'],
		gzipBytes: 2700,
		...overrides,
	};
}

test('should accept a small chunk that exports the component and imports no heavy dependency', () => {
	expect(findTreeShakingProblems(buildChunk(), EXPECTATION)).toEqual([]);
});

test('should report a chunk that does not export the component', () => {
	const problems = findTreeShakingProblems(
		buildChunk({ exports: [] }),
		EXPECTATION
	);

	expect(problems).toEqual(['Button: the bundle does not export it.']);
});

test('should report each heavy dependency the chunk imports, subpaths included', () => {
	const problems = findTreeShakingProblems(
		buildChunk({ imports: ['zustand/middleware', 'react-call'] }),
		EXPECTATION
	);

	expect(problems).toHaveLength(2);
	expect(problems[0]).toContain("'zustand'");
	expect(problems[1]).toContain("'react-call'");
});

test('should print the measured size and the ceiling when the chunk is too large', () => {
	const problems = findTreeShakingProblems(
		buildChunk({ gzipBytes: 3001 }),
		EXPECTATION
	);

	expect(problems).toEqual([
		'Button: 3001 bytes gzipped, above the ceiling of 3000 bytes.',
	]);
});

test('should not mistake a package with a similar prefix for a heavy dependency', () => {
	const chunk = buildChunk({ imports: ['zustand-extras'] });

	expect(findTreeShakingProblems(chunk, EXPECTATION)).toEqual([]);
});

test('should accept a control chunk that imports zustand', () => {
	expect(
		findBrokenControlProblems(buildChunk({ imports: ['zustand'] }))
	).toEqual([]);
});

test('should report a control chunk that does not import zustand', () => {
	const problems = findBrokenControlProblems(buildChunk({ imports: [] }));

	expect(problems).toHaveLength(1);
	expect(problems[0]).toContain('Fix the check itself');
});

test('should allow a dependency that the entry does not forbid', () => {
	const expectation = { ...EXPECTATION, forbiddenDependencies: ['zustand'] };
	const chunk = buildChunk({ imports: ['react-call'] });

	expect(findTreeShakingProblems(chunk, expectation)).toEqual([]);
});

test('should report a component folder the bundle must not pull', () => {
	const problems = findTreeShakingProblems(
		buildChunk({
			moduleIds: [
				'/lib/dist/components/button/button.js',
				'/lib/dist/components/shared/radius.js',
				'/lib/dist/components/modal/modal.js',
			],
		}),
		{ ...EXPECTATION, allowedComponentDirectories: ['button', 'shared'] }
	);

	expect(problems).toEqual([
		'Button: the bundle holds modules of components/modal, which it must not pull.',
	]);
});

test('should accept a bundle that only holds the allowed component folders', () => {
	const problems = findTreeShakingProblems(
		buildChunk({
			moduleIds: [
				'/lib/dist/components/button/button.js',
				'/lib/dist/components/ui_provider/use_component_defaults.js',
			],
		}),
		{
			...EXPECTATION,
			allowedComponentDirectories: ['button', 'ui_provider'],
		}
	);

	expect(problems).toEqual([]);
});

test('should not restrict the component folders when none are allowed explicitly', () => {
	const problems = findTreeShakingProblems(
		buildChunk({ moduleIds: ['/lib/dist/components/modal/modal.js'] }),
		EXPECTATION
	);

	expect(problems).toEqual([]);
});
