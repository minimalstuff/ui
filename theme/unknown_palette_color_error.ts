export class UnknownPaletteColorError extends Error {
	readonly code = 'E_UNKNOWN_PALETTE_COLOR';

	constructor(colorKey: string) {
		super(`The presetWind4 palette has no colour "${colorKey}".`);
	}
}
