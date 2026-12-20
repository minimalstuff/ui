import { spawnSync } from 'node:child_process';
import { mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';

const DEFAULT_OUTPUT_DIRECTORY = '.cache/style-snapshots/latest';
const USAGE =
	'Usage: node scripts/style_snapshot.ts --out <dir> [--skip-build]';

export class StyleSnapshotRunError extends Error {
	readonly code = 'E_STYLE_SNAPSHOT_RUN';
}

function resolveOutputDirectory(requestedDirectory: string): string {
	const outputDirectory = path.resolve(requestedDirectory);
	const isUnsafe =
		outputDirectory === path.parse(outputDirectory).root ||
		process.cwd().startsWith(outputDirectory);
	if (!isUnsafe) return outputDirectory;
	throw new StyleSnapshotRunError(
		`Refusing to empty ${outputDirectory}: it contains the repository`
	);
}

function readArguments() {
	const { values } = parseArgs({
		options: {
			out: { type: 'string', default: DEFAULT_OUTPUT_DIRECTORY },
			'skip-build': { type: 'boolean', default: false },
		},
		strict: true,
	});
	return {
		outputDirectory: resolveOutputDirectory(values.out),
		shouldBuild: !values['skip-build'],
	};
}

function runCommand(
	command: string,
	commandArguments: readonly string[],
	environment: NodeJS.ProcessEnv
): number | null {
	return spawnSync(command, commandArguments, {
		stdio: 'inherit',
		env: { ...process.env, ...environment },
	}).status;
}

function runBuild(): void {
	const status = runCommand('pnpm', ['exec', 'vite', 'build'], {
		VITE_BUILD_LIB: '1',
	});
	if (status === 0) return;
	throw new StyleSnapshotRunError(`The library build exited with ${status}`);
}

async function runSnapshotTests(outputDirectory: string): Promise<void> {
	const status = runCommand(
		'pnpm',
		[
			'exec',
			'vitest',
			'run',
			'--project',
			'style-snapshot',
			'--project',
			'style-snapshot-tests',
		],
		{
			MS_STYLE_SNAPSHOT: '1',
			MS_STORY_CSS: 'dist',
			MS_STYLE_SNAPSHOT_DIR: outputDirectory,
		}
	);
	if (status === 0) return;
	throw new StyleSnapshotRunError(
		`vitest exited with ${status}: a snapshot of a failed story is not a baseline`
	);
}

async function run(): Promise<void> {
	const { outputDirectory, shouldBuild } = readArguments();
	await rm(outputDirectory, { recursive: true, force: true });
	await mkdir(outputDirectory, { recursive: true });
	if (shouldBuild) runBuild();
	await runSnapshotTests(outputDirectory);
	console.log(`Style snapshot written to ${outputDirectory}`);
}

await run().catch((error: unknown) => {
	console.error(error instanceof Error ? error.message : error);
	console.error(USAGE);
	process.exitCode = 1;
});
