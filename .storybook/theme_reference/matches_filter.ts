import type {
	ReferenceHook,
	ReferenceToken,
} from '#theme/reference/theme_reference_types.ts';

function toTerms(query: string): string[] {
	return query.toLowerCase().split(/\s+/).filter(Boolean);
}

function includesEveryTerm(
	fields: readonly (string | undefined)[],
	query: string
): boolean {
	const haystack = fields.join('\n').toLowerCase();
	return toTerms(query).every((term) => haystack.includes(term));
}

/** A token matches when every word of the query is in its name, kind, group, values, description or slots. */
export function matchesToken(
	token: Readonly<ReferenceToken>,
	query: string
): boolean {
	return includesEveryTerm(
		[
			token.name,
			token.nature,
			token.group,
			token.isIcon ? undefined : token.light,
			token.isIcon ? undefined : token.dark,
			token.description,
			...token.slots,
		],
		query
	);
}

/** A hook matches when every word of the query is in its name, component, fallback or description. */
export function matchesHook(
	hook: Readonly<ReferenceHook>,
	component: string,
	query: string
): boolean {
	return includesEveryTerm(
		[hook.name, component, hook.fallback, hook.description],
		query
	);
}
