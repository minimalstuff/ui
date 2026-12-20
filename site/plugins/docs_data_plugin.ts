import type { Plugin } from 'vite';

import {
	buildDocsData,
	listDocsDataSources,
} from '#site/plugins/build_docs_data.ts';

const MODULE_ID = 'virtual:ms-docs-data';
const RESOLVED_MODULE_ID = `\0${MODULE_ID}`;

/** Serves `virtual:ms-docs-data`: `docsData`, the props, history and test titles of each documented component. */
export function docsDataPlugin(rootDirectory: string): Plugin {
	return {
		name: 'ms-docs-data',
		resolveId(source) {
			return source === MODULE_ID ? RESOLVED_MODULE_ID : undefined;
		},
		hotUpdate({ type, file, modules }) {
			if (type !== 'create' || !file.endsWith('.docs.tsx')) return undefined;
			const docsData =
				this.environment.moduleGraph.getModuleById(RESOLVED_MODULE_ID);
			return docsData ? [...modules, docsData] : undefined;
		},
		load(moduleId) {
			if (moduleId !== RESOLVED_MODULE_ID) return undefined;
			listDocsDataSources(rootDirectory).forEach((file) =>
				this.addWatchFile(file)
			);
			const docsData = buildDocsData(rootDirectory);
			return `export const docsData = ${JSON.stringify(docsData)};`;
		},
	};
}
