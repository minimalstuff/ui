/**
 * The name of a group of colour tokens that `derive.css` recomputes together,
 * for the `data-ms-theme` attribute: `data-ms-theme="primary"` on an element
 * recomputes the tokens derived from `--ms-color-primary` on that element, and
 * only them. A space separated list names several groups.
 *
 * - `primary`, `info`, `danger`, `success`, `warning`: the solid colour of the
 *   tone and every state, tint and text colour derived from it. `danger` also
 *   covers `--ms-color-focus-invalid`.
 * - `neutral`: the same for the neutral tone, plus `--ms-color-on-neutral-active`.
 * - `ink`: `ink-muted` and `ink-subtle`, and `neutral-ink` which follows `ink-muted`.
 * - `border`: `border-strong`, `border-overlay`, `scrollbar` and
 *   `scrollbar-hover`, and `neutral-border` which follows `border-strong`.
 * - `selected`: `selected-ink`, `selected-soft` and `item-active`.
 * - `surface`: `focus-offset` only. The light tints of every tone are mixed
 *   into the surface, but a local surface does not recompute them: a tone does.
 */
export type UIThemeGroup =
	| 'primary'
	| 'neutral'
	| 'info'
	| 'danger'
	| 'success'
	| 'warning'
	| 'ink'
	| 'border'
	| 'surface'
	| 'selected';
