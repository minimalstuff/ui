import { existsSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

const LIBRARY_STYLESHEET_MODULE_ID = 'virtual:ms-library-stylesheet';
const RESOLVED_MODULE_ID = `\0${LIBRARY_STYLESHEET_MODULE_ID}`;
const BUILT_STYLESHEET_PATH = 'dist/minimalstuff-ui.css';
const BUILT_STYLESHEET_MODE = 'dist';

function isBuiltStylesheetMode(): boolean {
	return process.env.MS_STORY_CSS === BUILT_STYLESHEET_MODE;
}

/**
 * Serves `virtual:ms-library-stylesheet`: the built library stylesheet when
 * `MS_STORY_CSS=dist`, the stylesheet the library's UnoCSS config generates
 * from the component sources otherwise.
 */
export function libraryStylesheetPlugin(rootDirectory: string): Plugin {
	const stylesheetPath = path.resolve(rootDirectory, BUILT_STYLESHEET_PATH);

	return {
		name: 'ms-library-stylesheet',
		buildStart() {
			if (!isBuiltStylesheetMode() || existsSync(stylesheetPath)) return;
			throw new Error(
				`MS_STORY_CSS=dist needs ${stylesheetPath}: run the library build first (VITE_BUILD_LIB=1 vite build).`
			);
		},
		resolveId(source) {
			if (source !== LIBRARY_STYLESHEET_MODULE_ID) return undefined;
			return RESOLVED_MODULE_ID;
		},
		load(moduleId) {
			if (moduleId !== RESOLVED_MODULE_ID) return undefined;
			if (!isBuiltStylesheetMode()) return `import 'virtual:uno.css';`;
			return `import ${JSON.stringify(stylesheetPath)};`;
		},
	};
}
