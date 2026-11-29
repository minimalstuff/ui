import { readFileSync } from 'node:fs';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { build } from 'vite';

type Specificity = readonly [number, number, number];

type ConsumerTargetSet = {
	readonly name: string;
	readonly cssTarget: readonly string[] | undefined;
};

type StylesheetToCheck = {
	readonly origin: string;
	readonly content: string;
};

const STYLESHEET_PATH = 'dist/minimalstuff-ui.css';
const NO_SPECIFICITY: Specificity = [0, 0, 0];
const MAXIMUM_ARGUMENT_PSEUDO_CLASSES = new Set([
	'is',
	'not',
	'has',
	'matches',
	'-webkit-any',
	'-moz-any',
]);
const IS_FUNCTION_PATTERN = /:(?:is|matches|-webkit-any|-moz-any)\(/g;
const REMINIFIED_ENTRY_FILE_NAME = 'entry.js';
const CONSUMER_TARGET_SETS: readonly ConsumerTargetSet[] = [
	{ name: "Vite's default targets", cssTarget: undefined },
	{
		name: 'older targets (es2020, edge88, firefox78, chrome87, safari14)',
		cssTarget: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
	},
	{
		name: 'recent targets (chrome120, firefox121, safari17)',
		cssTarget: ['chrome120', 'firefox121', 'safari17'],
	},
];
const LEGACY_PSEUDO_ELEMENTS = new Set([
	'before',
	'after',
	'first-line',
	'first-letter',
]);
const HEXADECIMAL_ESCAPE_PATTERN = /^[0-9a-fA-F]{1,6}[ \t\n]?/;
const IDENTIFIER_CHARACTER_PATTERN = /[\w\u0080-￿-]/;
const OPENING_BRACKETS = '([';
const CLOSING_BRACKETS = ')]';
const QUOTES = '"\'';

function addSpecificity(left: Specificity, right: Specificity): Specificity {
	return [left[0] + right[0], left[1] + right[1], left[2] + right[2]];
}

function compareSpecificity(left: Specificity, right: Specificity): number {
	return left[0] - right[0] || left[1] - right[1] || left[2] - right[2];
}

function maximumSpecificity(
	specificities: readonly Specificity[]
): Specificity {
	return specificities.reduce(
		(highest, current) =>
			compareSpecificity(current, highest) > 0 ? current : highest,
		NO_SPECIFICITY
	);
}

function skipEscape(text: string, backslashIndex: number): number {
	const hexadecimalEscape = HEXADECIMAL_ESCAPE_PATTERN.exec(
		text.slice(backslashIndex + 1)
	);
	return backslashIndex + 1 + (hexadecimalEscape?.[0].length ?? 1);
}

function skipQuotedString(text: string, quoteIndex: number): number {
	let index = quoteIndex + 1;
	while (index < text.length && text[index] !== text[quoteIndex]) {
		index = text[index] === '\\' ? index + 2 : index + 1;
	}
	return index + 1;
}

function skipGroup(text: string, openingIndex: number): number {
	let depth = 0;
	let index = openingIndex;
	while (index < text.length) {
		const character = text[index];
		if (character === '\\') index = skipEscape(text, index);
		else if (QUOTES.includes(character)) index = skipQuotedString(text, index);
		else {
			if (OPENING_BRACKETS.includes(character)) depth++;
			if (CLOSING_BRACKETS.includes(character)) depth--;
			index++;
			if (depth === 0) return index;
		}
	}
	return index;
}

function splitTopLevel(text: string): readonly string[] {
	const parts: string[] = [];
	let partStart = 0;
	let index = 0;
	while (index < text.length) {
		const character = text[index];
		if (character === '\\') index = skipEscape(text, index);
		else if (QUOTES.includes(character)) index = skipQuotedString(text, index);
		else if (OPENING_BRACKETS.includes(character))
			index = skipGroup(text, index);
		else {
			if (character === ',') {
				parts.push(text.slice(partStart, index));
				partStart = index + 1;
			}
			index++;
		}
	}
	parts.push(text.slice(partStart));
	return parts;
}

function skipIdentifier(text: string, startIndex: number): number {
	let index = startIndex;
	while (index < text.length) {
		if (text[index] === '\\') index = skipEscape(text, index);
		else if (IDENTIFIER_CHARACTER_PATTERN.test(text[index])) index++;
		else break;
	}
	return index;
}

function computeArgumentSpecificity(
	pseudoClassName: string,
	argumentText: string
): Specificity {
	if (pseudoClassName === 'where') return NO_SPECIFICITY;
	if (!MAXIMUM_ARGUMENT_PSEUDO_CLASSES.has(pseudoClassName)) return [0, 1, 0];
	return maximumSpecificity(
		splitTopLevel(argumentText).map(computeSpecificity)
	);
}

function computePseudoSpecificity(
	selector: string,
	colonIndex: number
): { specificity: Specificity; endIndex: number } {
	const isPseudoElement = selector[colonIndex + 1] === ':';
	const nameStart = colonIndex + (isPseudoElement ? 2 : 1);
	const nameEnd = skipIdentifier(selector, nameStart);
	const name = selector.slice(nameStart, nameEnd).toLowerCase();
	const hasArguments = selector[nameEnd] === '(';
	const endIndex = hasArguments ? skipGroup(selector, nameEnd) : nameEnd;

	if (isPseudoElement || LEGACY_PSEUDO_ELEMENTS.has(name)) {
		return { specificity: [0, 0, 1], endIndex };
	}
	const argumentText = hasArguments
		? selector.slice(nameEnd + 1, endIndex - 1)
		: '';
	return {
		specificity: computeArgumentSpecificity(name, argumentText),
		endIndex,
	};
}

/** Specificity of a complex selector; escaped characters belong to the name. */
export function computeSpecificity(selector: string): Specificity {
	let total = NO_SPECIFICITY;
	let index = 0;
	while (index < selector.length) {
		const character = selector[index];
		if (character === '.' || character === '#') {
			const endIndex = skipIdentifier(selector, index + 1);
			total = addSpecificity(total, character === '#' ? [1, 0, 0] : [0, 1, 0]);
			index = endIndex;
		} else if (character === '[') {
			total = addSpecificity(total, [0, 1, 0]);
			index = skipGroup(selector, index);
		} else if (character === ':') {
			const pseudo = computePseudoSpecificity(selector, index);
			total = addSpecificity(total, pseudo.specificity);
			index = pseudo.endIndex;
		} else if (
			IDENTIFIER_CHARACTER_PATTERN.test(character) ||
			character === '\\'
		) {
			total = addSpecificity(total, [0, 0, 1]);
			index = skipIdentifier(selector, index);
		} else {
			index++;
		}
	}
	return total;
}

function extractRulePreludes(stylesheet: string): readonly string[] {
	const preludes: string[] = [];
	let segmentStart = 0;
	let index = 0;
	while (index < stylesheet.length) {
		const character = stylesheet[index];
		if (character === '\\') index = skipEscape(stylesheet, index);
		else if (QUOTES.includes(character)) {
			index = skipQuotedString(stylesheet, index);
		} else {
			if (character === '{')
				preludes.push(stylesheet.slice(segmentStart, index));
			if ('{};'.includes(character)) segmentStart = index + 1;
			index++;
		}
	}
	return preludes
		.map((prelude) => prelude.trim())
		.filter((prelude) => !prelude.startsWith('@'));
}

function findIsArguments(selector: string): readonly string[] {
	return Array.from(selector.matchAll(IS_FUNCTION_PATTERN), (match) => {
		const openingIndex = match.index + match[0].length - 1;
		const closingIndex = skipGroup(selector, openingIndex);
		return selector.slice(openingIndex + 1, closingIndex - 1);
	});
}

function hasMixedSpecificity(argumentText: string): boolean {
	const specificities = splitTopLevel(argumentText).map(computeSpecificity);
	return specificities.some(
		(specificity) => compareSpecificity(specificity, specificities[0]) !== 0
	);
}

export function findMixedSpecificityIsSelectors(
	stylesheet: string
): readonly string[] {
	return extractRulePreludes(stylesheet).filter((prelude) =>
		findIsArguments(prelude).some(hasMixedSpecificity)
	);
}

function reportMixedSpecificitySelector(
	selector: string,
	origin: string
): void {
	console.error(
		`${selector}: ${origin}, the minifier merged selectors of different specificity into :is(), ` +
			'which gives every one of them the highest specificity and lets the lower ones ' +
			'beat state rules (focus-visible, dark). Keep UnoCSS from merging selectors ' +
			'(`mergeSelectors: false` in uno.config.ts).'
	);
}

/** Bundles the stylesheet the way a consumer's Vite build does (default minifier and targets). */
async function minifyLikeConsumer(
	stylesheetPath: string,
	cssTarget: ConsumerTargetSet['cssTarget']
): Promise<string> {
	const workingDirectory = await mkdtemp(path.join(tmpdir(), 'ms-ui-css-'));
	try {
		const entryPath = path.join(workingDirectory, REMINIFIED_ENTRY_FILE_NAME);
		await writeFile(
			entryPath,
			`import ${JSON.stringify(path.resolve(stylesheetPath))};\n`
		);
		const output = await build({
			configFile: false,
			logLevel: 'silent',
			build: {
				write: false,
				...(cssTarget && { cssTarget: [...cssTarget] }),
				lib: { entry: entryPath, formats: ['es'] },
			},
		});
		const bundles = Array.isArray(output) ? output : [output];
		const stylesheet = bundles
			.flatMap((bundle) => ('output' in bundle ? bundle.output : []))
			.find((file) => file.type === 'asset' && file.fileName.endsWith('.css'));
		if (stylesheet?.type !== 'asset') {
			throw new Error('The re-minification produced no stylesheet.');
		}
		return String(stylesheet.source);
	} finally {
		await rm(workingDirectory, { recursive: true, force: true });
	}
}

async function collectStylesheets(
	stylesheetPath: string
): Promise<readonly StylesheetToCheck[]> {
	const reminified = await Promise.all(
		CONSUMER_TARGET_SETS.map(async ({ name, cssTarget }) => ({
			origin: `after a consumer's re-minification with ${name}`,
			content: await minifyLikeConsumer(stylesheetPath, cssTarget),
		}))
	);
	return [
		{
			origin: 'in the published stylesheet',
			content: readFileSync(stylesheetPath, 'utf-8'),
		},
		...reminified,
	];
}

async function main(): Promise<void> {
	const stylesheetPath = process.argv[2] ?? STYLESHEET_PATH;
	const stylesheets = await collectStylesheets(stylesheetPath);
	let hasProblem = false;

	for (const { origin, content } of stylesheets) {
		for (const selector of findMixedSpecificityIsSelectors(content)) {
			reportMixedSpecificitySelector(selector, origin);
			hasProblem = true;
		}
	}
	if (hasProblem) process.exit(1);
}

if (import.meta.main) {
	await main();
}
