export class UnmappedGenericVariableError extends Error {
	readonly code = 'E_UNMAPPED_GENERIC_VARIABLE';

	constructor(variableName: string) {
		super(
			`presetWind4 emitted ${variableName}, which the token manifest does not rename. ` +
				'Add a token with this genericName to theme/value_tokens.ts, or stop using the utility that reads it.'
		);
	}
}
