const LIBRARY_IMPORT =
	/^import (type )?\{([^}]*)\} from '#components\/[^']+';\n/gm;
const MAXIMUM_LINE_LENGTH = 80;

function listNames(isType: string | undefined, names: string): string[] {
	return names
		.split(',')
		.map((name) => name.trim())
		.filter(Boolean)
		.map((name) => (isType ? `type ${name}` : name));
}

function writeImport(names: readonly string[]): string {
	const line = `import { ${names.join(', ')} } from '@minimalstuff/ui';\n`;
	if (line.length <= MAXIMUM_LINE_LENGTH) return line;
	return `import {\n\t${names.join(',\n\t')},\n} from '@minimalstuff/ui';\n`;
}

/** An example as an app would write it: the library imported once, by its package name. */
export function toPublicImports(source: string): string {
	const names = [...source.matchAll(LIBRARY_IMPORT)].flatMap(
		([, isType, imported = '']) => listNames(isType, imported)
	);
	let isWritten = false;
	return source
		.replace(LIBRARY_IMPORT, () => {
			if (isWritten) return '';
			isWritten = true;
			return writeImport(names);
		})
		.trim();
}
