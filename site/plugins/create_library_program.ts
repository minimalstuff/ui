import ts from '@typescript/typescript6';
import path from 'node:path';

const TSCONFIG_FILE = 'tsconfig.app.json';

/** A TypeScript program over `entryFiles` and what they import, with the compiler options of the app. */
export function createLibraryProgram(
	rootDirectory: string,
	entryFiles: readonly string[]
): ts.Program {
	const { config } = ts.readConfigFile(
		path.join(rootDirectory, TSCONFIG_FILE),
		(filePath) => ts.sys.readFile(filePath)
	);
	const { options } = ts.convertCompilerOptionsFromJson(
		config.compilerOptions,
		rootDirectory
	);
	return ts.createProgram({ rootNames: [...entryFiles], options });
}
