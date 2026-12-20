import type { PlaygroundValue } from '#site/component_page/playground/read_initial_values.ts';

const PACKAGE_NAME = '@minimalstuff/ui';
const LINE_WIDTH = 80;
const NEEDS_EXPRESSION = /["\\]/;
const NEEDS_EXPRESSION_AS_TEXT = /[<>{}]|^\s|\s$/;

type SnippetInput = {
	componentName: string;
	values: Readonly<Record<string, PlaygroundValue>>;
	defaults: Readonly<Partial<Record<string, PlaygroundValue>>>;
};

function formatAttribute(name: string, value: PlaygroundValue): string {
	if (value === true) return name;
	if (value === false) return `${name}={false}`;
	return NEEDS_EXPRESSION.test(value)
		? `${name}={${JSON.stringify(value)}}`
		: `${name}="${value}"`;
}

function formatElement(
	componentName: string,
	attributes: readonly string[],
	children: string
): string {
	const opening = [componentName, ...attributes].join(' ');
	const singleLine = `<${opening}>${children}</${componentName}>`;
	if (singleLine.length <= LINE_WIDTH) return singleLine;
	const lines = attributes.map((attribute) => `\t${attribute}`).join('\n');
	const head = lines ? `<${componentName}\n${lines}\n>` : `<${componentName}>`;
	return `${head}\n\t${children}\n</${componentName}>`;
}

/** The code that renders what the playground shows: only what differs from the defaults. */
export function buildSnippet({
	componentName,
	values,
	defaults,
}: Readonly<SnippetInput>): string {
	const { children = componentName, ...props } = values;
	const attributes = Object.entries(props)
		.filter(([name, value]) => value !== defaults[name])
		.map(([name, value]) => formatAttribute(name, value));
	const label = String(children);
	const text = NEEDS_EXPRESSION_AS_TEXT.test(label)
		? `{${JSON.stringify(label)}}`
		: label;
	const element = formatElement(componentName, attributes, text);
	return `import { ${componentName} } from '${PACKAGE_NAME}';\n\n${element}`;
}
