/**
 * Light inks that stay readable on their own soft fill, on a cream surface as
 * well as on white, for any brand colour (see `realistic_bases.test.ts`), need
 * a lower lightness than the defaults have: they sit further from the default
 * than the 0.02 of the other tokens, and no further than this. Keyed by token
 * name and mode.
 */
export const READABILITY_EXCEPTIONS: Readonly<Record<string, number>> = {
	'--ms-color-warning-ink light': 0.05,
	'--ms-color-success-ink light': 0.033,
};
