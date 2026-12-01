export class UngroupedDerivedTokenError extends Error {
	readonly code = 'E_UNGROUPED_DERIVED_TOKEN';

	constructor(tokenName: string, mode: string) {
		super(
			`${tokenName} in ${mode} mode does not derive, directly or through another derived token, from the base colour of any group.`
		);
	}
}
