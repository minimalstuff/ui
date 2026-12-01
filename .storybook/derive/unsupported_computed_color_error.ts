export class UnsupportedComputedColorError extends Error {
	readonly code = 'E_UNSUPPORTED_COMPUTED_COLOR';

	constructor(value: string) {
		super(
			`The browser serialized a colour the derive checks do not read: "${value}".`
		);
	}
}
