export class UnparsableColorError extends Error {
	readonly code = 'E_UNPARSABLE_COLOR';

	constructor(value: string) {
		super(`"${value}" is not an opaque oklch() or hexadecimal colour.`);
	}
}
