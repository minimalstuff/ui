/**
 * The `@supports` condition around every rule of `derive.css`. The relative
 * colour syntax first shipped in Safari 16.4 without `calc()` on the channels:
 * a guard without it would let that Safari in, where every derived token
 * would be invalid. A browser that fails the guard keeps the literals of
 * `style.css`.
 */
export const DERIVE_SUPPORTS_GUARD =
	'@supports (color: oklch(from red calc(l - 0.1) c h))';
