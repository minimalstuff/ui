import path from 'node:path';

const DOCS_FILE_SUFFIX = '.docs.tsx';

/** `confirm_modal` for `.../confirm_modal.docs.tsx`. */
export function getDocsBaseName(docsFile: string): string {
	return path.basename(docsFile, DOCS_FILE_SUFFIX);
}

/** The exported name a component file is named after: `ConfirmModal` for `confirm_modal`. */
export function toComponentName(baseName: string): string {
	return baseName
		.split('_')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join('');
}

/** The implementation file that sits beside a docs file. */
export function getComponentFile(docsFile: string): string {
	return path.join(path.dirname(docsFile), `${getDocsBaseName(docsFile)}.tsx`);
}
