export class MissingHookFallbackError extends Error {
	readonly code = 'E_MISSING_HOOK_FALLBACK';

	constructor(hookName: string) {
		super(
			`The hook ${hookName} has no fallback in theme/listed_tokens.ts, and its rule gives none.`
		);
	}
}
