import { isLibraryStyleSelector } from '#node-scripts/collect_stylesheet_facts.ts';
import { computeSelectorSpecificity } from '#node-scripts/compute_selector_specificity.ts';
import { listShorthandLonghands } from '#node-scripts/list_shorthand_longhands.ts';
import type {
	CdpProperty,
	CdpRuleMatch,
	MatchedStyles,
} from '#node-scripts/matched_styles_types.ts';
import type {
	CheckTarget,
	LibraryDeclaration,
} from '#node-scripts/style_check_types.ts';

type Candidate = {
	readonly property: string;
	readonly longhands: readonly string[];
	readonly value: string;
	readonly isImportant: boolean;
	readonly isAuthor: boolean;
	readonly specificity: number;
	readonly library?: { readonly selector: string; readonly mediaText: string };
};

const PSEUDO_TARGETS: Readonly<Record<string, CheckTarget>> = {
	before: '::before',
	after: '::after',
	placeholder: '::placeholder',
	backdrop: '::backdrop',
};
const IMPORTANT_SUFFIX = /\s*!important\s*$/;
const INLINE_SPECIFICITY = Number.MAX_SAFE_INTEGER;
const AUTHOR_ORIGINS = new Set(['regular', 'inline']);

class UnsupportedPseudoElementError extends Error {
	readonly code = 'E_UNSUPPORTED_PSEUDO_ELEMENT';
}

/**
 * A declaration the browser dropped as invalid does not take part in the
 * cascade. A custom property is never invalid at parse time, yet the browser
 * flags one written with `!important` as not parsed, so it is kept.
 */
function isActive(property: CdpProperty): boolean {
	if (property.disabled === true) return false;
	return property.parsedOk !== false || property.name.startsWith('--');
}

/** The declarations the author wrote: the browser appends their expansion after them, which is left out. */
function toCandidates(
	properties: readonly CdpProperty[],
	origin: Pick<Candidate, 'isAuthor' | 'specificity' | 'library'>
): Candidate[] {
	return properties
		.filter((property) => isActive(property) && property.text !== undefined)
		.map((property) => ({
			property: property.name,
			longhands:
				property.longhandProperties?.map(({ name }) => name) ??
				listShorthandLonghands(property.name),
			value: property.value.replace(IMPORTANT_SUFFIX, ''),
			isImportant: property.important === true,
			...origin,
		}));
}

function readMatchingSelector(match: Readonly<CdpRuleMatch>): string {
	const [firstIndex] = match.matchingSelectors;
	return match.rule.selectorList.selectors[firstIndex ?? 0]?.text ?? '';
}

function listRuleCandidates(
	matches: readonly CdpRuleMatch[],
	libraryStyleSheetIds: ReadonlySet<string>
): Candidate[] {
	return matches.flatMap((match) => {
		const selector = readMatchingSelector(match);
		const isLibrary =
			match.rule.styleSheetId !== undefined &&
			libraryStyleSheetIds.has(match.rule.styleSheetId) &&
			isLibraryStyleSelector(selector);
		const mediaText = (match.rule.media ?? [])
			.map(({ text }) => text)
			.join(' and ');
		return toCandidates(match.rule.style.cssProperties, {
			isAuthor: AUTHOR_ORIGINS.has(match.rule.origin),
			specificity: computeSelectorSpecificity(selector),
			library: isLibrary ? { selector, mediaText } : undefined,
		});
	});
}

/** The cascade: `!important`, then author over user agent, then specificity; the later rule breaks a tie. */
function pickWinner(candidates: readonly Candidate[]): Candidate | undefined {
	const rank = (candidate: Candidate): number[] => [
		candidate.isImportant ? 1 : 0,
		candidate.isAuthor ? 1 : 0,
		candidate.specificity,
	];
	const isAtLeast = (candidate: Candidate, winner: Candidate): boolean => {
		const [candidateRank, winnerRank] = [rank(candidate), rank(winner)];
		const difference = candidateRank.findIndex(
			(value, position) => value !== winnerRank[position]
		);
		return (
			difference === -1 || candidateRank[difference] > winnerRank[difference]
		);
	};
	return candidates.reduce<Candidate | undefined>(
		(winner, candidate) =>
			winner === undefined || isAtLeast(candidate, winner) ? candidate : winner,
		undefined
	);
}

/** A declaration wins when it keeps at least one of the longhands it sets. */
function toDeclarations(
	elementId: number,
	target: CheckTarget,
	candidates: readonly Candidate[]
): LibraryDeclaration[] {
	const winners = new Set<Candidate | undefined>(
		Array.from(
			new Set(candidates.flatMap(({ longhands }) => longhands)),
			(longhand) =>
				pickWinner(
					candidates.filter((candidate) =>
						candidate.longhands.includes(longhand)
					)
				)
		)
	);
	return candidates.flatMap((candidate) => {
		if (!candidate.library) return [];
		return [
			{
				elementId,
				target,
				property: candidate.property,
				longhands: candidate.longhands,
				value: candidate.value,
				selector: candidate.library.selector,
				mediaText: candidate.library.mediaText,
				isWinner: winners.has(candidate),
			},
		];
	});
}

function resolvePseudoTarget(pseudoType: string): CheckTarget {
	const target = PSEUDO_TARGETS[pseudoType];
	if (target) return target;
	throw new UnsupportedPseudoElementError(
		`The style check does not read ::${pseudoType} yet`
	);
}

/**
 * Every declaration of the library's stylesheet that applies to an element or
 * to one of its pseudo-elements, with the one the cascade keeps flagged. Only
 * rules in scope of the contract count: a rule of the reset is not listed.
 */
export function listLibraryDeclarations(
	elementId: number,
	matchedStyles: Readonly<MatchedStyles>,
	libraryStyleSheetIds: ReadonlySet<string>
): LibraryDeclaration[] {
	const elementCandidates = [
		...listRuleCandidates(
			matchedStyles.matchedCSSRules ?? [],
			libraryStyleSheetIds
		),
		...toCandidates(matchedStyles.inlineStyle?.cssProperties ?? [], {
			isAuthor: true,
			specificity: INLINE_SPECIFICITY,
		}),
	];
	const pseudoDeclarations = (matchedStyles.pseudoElements ?? []).flatMap(
		({ pseudoType, matches }) => {
			const candidates = listRuleCandidates(matches, libraryStyleSheetIds);
			if (!candidates.some(({ library }) => library)) return [];
			return toDeclarations(
				elementId,
				resolvePseudoTarget(pseudoType),
				candidates
			);
		}
	);
	return [
		...toDeclarations(elementId, 'self', elementCandidates),
		...pseudoDeclarations,
	];
}
