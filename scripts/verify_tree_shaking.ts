import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { build } from 'vite';

export type ChunkDescription = {
	readonly exports: readonly string[];
	readonly imports: readonly string[];
	readonly moduleIds: readonly string[];
	readonly gzipBytes: number;
};

type EntryExpectation = {
	readonly exportName: string;
	readonly maximumGzipBytes: number;
	readonly forbiddenDependencies: readonly string[];
	/** When set, the bundle may only hold modules of these `components/` folders: another component's folder means its code leaked in. */
	readonly allowedComponentDirectories?: readonly string[];
};

const LIBRARY_ENTRY_PATH = path.resolve('dist/index.js');
const ENTRY_FILE_NAME = 'entry.js';
const STATE_DEPENDENCY = 'zustand';
const CALL_DEPENDENCY = 'react-call';
const POSITIONING_DEPENDENCY = '@floating-ui/react-dom';
const CONTROL_EXPORT_NAME = 'useThemeStore';
const CONTROL_DEPENDENCY = STATE_DEPENDENCY;
const BUTTON_MAXIMUM_GZIP_BYTES = 5400;
const BADGE_MAXIMUM_GZIP_BYTES = 2500;
const MODAL_MAXIMUM_GZIP_BYTES = 13400;
const DRAWER_MAXIMUM_GZIP_BYTES = 10400;
const SIDE_PANEL_MAXIMUM_GZIP_BYTES = 8900;
const SIDEBAR_MAXIMUM_GZIP_BYTES = 12400;
const COMPONENT_DIRECTORY_PATTERN = /[\\/]components[\\/]([^\\/]+)[\\/]/;
const BUTTON_COMPONENT_DIRECTORIES = ['button', 'shared', 'ui_provider'];
const ALL_HEAVY_DEPENDENCIES = [
	STATE_DEPENDENCY,
	CALL_DEPENDENCY,
	POSITIONING_DEPENDENCY,
];
const TREE_SHAKEN_ENTRIES: readonly EntryExpectation[] = [
	{
		exportName: 'Button',
		maximumGzipBytes: BUTTON_MAXIMUM_GZIP_BYTES,
		forbiddenDependencies: ALL_HEAVY_DEPENDENCIES,
		allowedComponentDirectories: BUTTON_COMPONENT_DIRECTORIES,
	},
	{
		exportName: 'Badge',
		maximumGzipBytes: BADGE_MAXIMUM_GZIP_BYTES,
		forbiddenDependencies: ALL_HEAVY_DEPENDENCIES,
	},
	{
		exportName: 'Modal',
		maximumGzipBytes: MODAL_MAXIMUM_GZIP_BYTES,
		forbiddenDependencies: [POSITIONING_DEPENDENCY],
	},
	{
		exportName: 'Drawer',
		maximumGzipBytes: DRAWER_MAXIMUM_GZIP_BYTES,
		forbiddenDependencies: [POSITIONING_DEPENDENCY],
	},
	{
		exportName: 'SidePanel',
		maximumGzipBytes: SIDE_PANEL_MAXIMUM_GZIP_BYTES,
		forbiddenDependencies: [POSITIONING_DEPENDENCY],
	},
	{
		exportName: 'Sidebar',
		maximumGzipBytes: SIDEBAR_MAXIMUM_GZIP_BYTES,
		forbiddenDependencies: [POSITIONING_DEPENDENCY],
	},
];

function isImportOf(importedModule: string, packageName: string): boolean {
	return (
		importedModule === packageName ||
		importedModule.startsWith(`${packageName}/`)
	);
}

function listComponentDirectories(
	moduleIds: readonly string[]
): readonly string[] {
	const directories = moduleIds.flatMap((moduleId) => {
		const directory = COMPONENT_DIRECTORY_PATTERN.exec(moduleId)?.[1];
		return directory ? [directory] : [];
	});
	return Array.from(new Set(directories));
}

export function findTreeShakingProblems(
	chunk: ChunkDescription,
	expectation: Readonly<EntryExpectation>
): readonly string[] {
	const {
		exportName,
		maximumGzipBytes,
		forbiddenDependencies,
		allowedComponentDirectories,
	} = expectation;
	const problems: string[] = [];

	if (!chunk.exports.includes(exportName)) {
		problems.push(`${exportName}: the bundle does not export it.`);
	}
	for (const dependency of forbiddenDependencies) {
		if (chunk.imports.some((imported) => isImportOf(imported, dependency))) {
			problems.push(
				`${exportName}: the bundle imports '${dependency}', so unused components are not tree-shaken.`
			);
		}
	}
	for (const directory of listComponentDirectories(chunk.moduleIds)) {
		if (allowedComponentDirectories?.includes(directory) !== false) continue;
		problems.push(
			`${exportName}: the bundle holds modules of components/${directory}, which it must not pull.`
		);
	}
	if (chunk.gzipBytes > maximumGzipBytes) {
		problems.push(
			`${exportName}: ${chunk.gzipBytes} bytes gzipped, above the ceiling of ${maximumGzipBytes} bytes.`
		);
	}
	return problems;
}

export function findBrokenControlProblems(
	chunk: ChunkDescription
): readonly string[] {
	if (
		chunk.imports.some((imported) => isImportOf(imported, CONTROL_DEPENDENCY))
	) {
		return [];
	}
	return [
		`Control ${CONTROL_EXPORT_NAME}: the bundle does not import '${CONTROL_DEPENDENCY}', ` +
			'so this check no longer measures what it claims to. Fix the check itself.',
	];
}

function isOwnModule(moduleId: string): boolean {
	return (
		moduleId.startsWith('.') ||
		moduleId.startsWith('\0') ||
		path.isAbsolute(moduleId)
	);
}

async function bundleExport(exportName: string): Promise<ChunkDescription> {
	const workingDirectory = await mkdtemp(path.join(tmpdir(), 'ms-ui-shake-'));
	try {
		const entryPath = path.join(workingDirectory, ENTRY_FILE_NAME);
		await writeFile(
			entryPath,
			`export { ${exportName} } from ${JSON.stringify(LIBRARY_ENTRY_PATH)};\n`
		);
		const output = await build({
			configFile: false,
			logLevel: 'silent',
			build: {
				write: false,
				minify: true,
				lib: { entry: entryPath, formats: ['es'] },
				rolldownOptions: { external: (moduleId) => !isOwnModule(moduleId) },
			},
		});
		const bundles = Array.isArray(output) ? output : [output];
		const chunk = bundles
			.flatMap((bundle) => ('output' in bundle ? bundle.output : []))
			.find((file) => file.type === 'chunk' && file.isEntry);
		if (chunk?.type !== 'chunk') {
			throw new Error(`No entry chunk was produced for ${exportName}.`);
		}
		return {
			exports: chunk.exports,
			imports: chunk.imports,
			moduleIds: Object.keys(chunk.modules),
			gzipBytes: gzipSync(chunk.code).length,
		};
	} finally {
		await rm(workingDirectory, { recursive: true, force: true });
	}
}

async function collectProblems(): Promise<readonly string[]> {
	const [controlChunk, ...entryChunks] = await Promise.all([
		bundleExport(CONTROL_EXPORT_NAME),
		...TREE_SHAKEN_ENTRIES.map(({ exportName }) => bundleExport(exportName)),
	]);
	return [
		...TREE_SHAKEN_ENTRIES.flatMap((expectation, index) =>
			findTreeShakingProblems(entryChunks[index], expectation)
		),
		...findBrokenControlProblems(controlChunk),
	];
}

async function main(): Promise<void> {
	const problems = await collectProblems();

	if (problems.length === 0) return;

	problems.forEach((problem) => console.error(problem));
	process.exit(1);
}

if (import.meta.main) {
	await main();
}
