import { buildDocsData } from '#site/plugins/build_docs_data.ts';

/** A public prop of a documented component needs a JSDoc: it is the description the docs show. */
function listUndocumentedProps(rootDirectory: string): string[] {
	return Object.entries(buildDocsData(rootDirectory)).flatMap(
		([component, { props }]) =>
			props
				.filter(({ description }) => description === '')
				.map(({ name }) => `${component}.${name}`)
	);
}

function main(): void {
	const undocumented = listUndocumentedProps(process.cwd());
	if (undocumented.length === 0) return;
	console.error(
		`Public props without JSDoc (the docs site shows it as their description):\n${undocumented.join('\n')}`
	);
	process.exit(1);
}

if (import.meta.main) {
	main();
}
