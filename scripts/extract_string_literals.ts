export type StringLiteral = {
	readonly value: string;
	readonly line: number;
	/** Offsets of the raw text between the quotes (or of the template chunk) in the source. */
	readonly contentStart: number;
	readonly contentEnd: number;
	/** The first word of a template chunk that follows an expression: the expression completes it. */
	readonly isFirstWordPartial: boolean;
	/** The last word of a template chunk that precedes an expression: the expression completes it. */
	readonly isLastWordPartial: boolean;
};

type PositionedLiteral = {
	readonly value: string;
	readonly startIndex: number;
	readonly contentStart: number;
	readonly contentEnd: number;
	readonly isFirstWordPartial: boolean;
	readonly isLastWordPartial: boolean;
};

type ScanResult = {
	readonly endIndex: number;
	readonly literals: readonly PositionedLiteral[];
};

const QUOTES = '"\'';

function skipLineComment(source: string, index: number): ScanResult {
	const lineEnd = source.indexOf('\n', index);
	return {
		endIndex: lineEnd === -1 ? source.length : lineEnd,
		literals: [],
	};
}

function skipBlockComment(source: string, index: number): ScanResult {
	const commentEnd = source.indexOf('*/', index + 2);
	return {
		endIndex: commentEnd === -1 ? source.length : commentEnd + 2,
		literals: [],
	};
}

function readQuotedString(source: string, startIndex: number): ScanResult {
	const quote = source[startIndex];
	let value = '';
	let index = startIndex + 1;
	while (index < source.length) {
		const character = source[index];
		if (character === quote || character === '\n') break;
		const isEscape = character === '\\';
		value += isEscape ? (source[index + 1] ?? '') : character;
		index += isEscape ? 2 : 1;
	}
	return {
		endIndex: source[index] === quote ? index + 1 : index,
		literals: [
			{
				value,
				startIndex,
				contentStart: startIndex + 1,
				contentEnd: index,
				isFirstWordPartial: false,
				isLastWordPartial: false,
			},
		],
	};
}

type TemplateChunk = {
	readonly text: string;
	readonly startIndex: number;
	readonly endIndex: number;
	readonly followsExpression: boolean;
	readonly precedesExpression: boolean;
};

function toTemplateChunk({
	text,
	startIndex,
	endIndex,
	followsExpression,
	precedesExpression,
}: TemplateChunk): readonly PositionedLiteral[] {
	if (text.trim() === '') return [];
	return [
		{
			value: text,
			startIndex,
			contentStart: startIndex,
			contentEnd: endIndex,
			isFirstWordPartial: followsExpression && !/^\s/.test(text),
			isLastWordPartial: precedesExpression && !/\s$/.test(text),
		},
	];
}

function readTemplate(source: string, startIndex: number): ScanResult {
	const literals: PositionedLiteral[] = [];
	let chunk = '';
	let chunkStart = startIndex + 1;
	let chunkEnd = source.length;
	let followsExpression = false;
	let index = startIndex + 1;
	while (index < source.length) {
		const character = source[index];
		if (character === '`') {
			chunkEnd = index;
			index++;
			break;
		}
		if (character === '$' && source[index + 1] === '{') {
			literals.push(
				...toTemplateChunk({
					text: chunk,
					startIndex: chunkStart,
					endIndex: index,
					followsExpression,
					precedesExpression: true,
				})
			);
			const expression = scanCode(source, index + 2, true);
			literals.push(...expression.literals);
			index = expression.endIndex;
			chunk = '';
			chunkStart = index;
			followsExpression = true;
			continue;
		}
		const isEscape = character === '\\';
		chunk += isEscape ? (source[index + 1] ?? '') : character;
		index += isEscape ? 2 : 1;
	}
	literals.push(
		...toTemplateChunk({
			text: chunk,
			startIndex: chunkStart,
			endIndex: chunkEnd,
			followsExpression,
			precedesExpression: false,
		})
	);
	return { endIndex: index, literals };
}

function scanToken(source: string, index: number): ScanResult | undefined {
	const character = source[index];
	const nextCharacter = source[index + 1];
	if (character === '/' && nextCharacter === '/') {
		return skipLineComment(source, index);
	}
	if (character === '/' && nextCharacter === '*') {
		return skipBlockComment(source, index);
	}
	if (QUOTES.includes(character)) return readQuotedString(source, index);
	if (character === '`') return readTemplate(source, index);
	return undefined;
}

function scanCode(
	source: string,
	startIndex: number,
	isInsideTemplateExpression: boolean
): ScanResult {
	const literals: PositionedLiteral[] = [];
	let braceDepth = 0;
	let index = startIndex;
	while (index < source.length) {
		const scanned = scanToken(source, index);
		if (scanned) {
			literals.push(...scanned.literals);
			index = scanned.endIndex;
			continue;
		}
		if (source[index] === '{') braceDepth++;
		if (source[index] === '}') {
			if (isInsideTemplateExpression && braceDepth === 0) {
				return { endIndex: index + 1, literals };
			}
			braceDepth--;
		}
		index++;
	}
	return { endIndex: index, literals };
}

function toLine(source: string, index: number): number {
	return source.slice(0, index).split('\n').length;
}

/**
 * Every string literal of a TypeScript or TSX source, in order: single,
 * double and template literals (one entry per static chunk of a template),
 * with comments skipped. Not a parser: a regular expression literal or an
 * apostrophe in JSX text can produce a stray entry.
 */
export function extractStringLiterals(source: string): StringLiteral[] {
	return scanCode(source, 0, false).literals.map(
		({ startIndex, ...literal }) => ({
			...literal,
			line: toLine(source, startIndex),
		})
	);
}
