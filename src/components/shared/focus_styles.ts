/**
 * The four focus recipes in the library. Buttons draw an outline; text fields
 * draw a ring on `focus`; controls that hide their real input behind a custom
 * box (Checkbox, Switch, RadioOptions) draw the same ring on the box when the
 * input inside it is `:focus-visible`, so a mouse click shows no ring; menu
 * items and listbox options draw an inner outline.
 *
 * The recipes that draw on `focus-visible` do not carry `ms-outline-hidden`: the
 * browser shows no ring of its own without `focus-visible`, and the fallback of
 * that class in forced colours would draw the focus outline at rest.
 */

/** Pair with a `focus-visible:outline-*` colour from `BUTTON_COLOR_TOKENS`. */
export const BUTTON_FOCUS_OUTLINE =
	'focus-visible:ms-outline-focus-width focus-visible:ms-outline-offset-focus-width';

/** Pair with exactly one of the two ring colours below: both would compete for `--un-ring-color`. */
export const FIELD_FOCUS_RING =
	'focus:ms-outline-hidden focus:ms-ring-focus-width focus:ms-border-transparent';
export const FIELD_FOCUS_RING_COLOR = 'focus:ms-ring-focus';
export const FIELD_FOCUS_RING_ERROR = 'focus:ms-ring-focus-invalid';

/** Pair with one of the two colours below, which are mutually exclusive. */
export const CONTROL_FOCUS_RING =
	'has-[:focus-visible]:ms-outline-hidden has-[:focus-visible]:ms-ring-focus-width has-[:focus-visible]:ms-ring-offset-focus-width has-[:focus-visible]:ms-ring-offset-focus-offset';
export const CONTROL_FOCUS_RING_COLOR = 'has-[:focus-visible]:ms-ring-focus';
export const CONTROL_FOCUS_RING_ERROR_COLOR =
	'has-[:focus-visible]:ms-ring-focus-invalid';

/**
 * `MenuItem` and the `MultiCombobox` search field: they receive real focus, so
 * the outline follows `focus-visible`.
 */
export const ACTIVE_ITEM_FOCUS_OUTLINE =
	'focus-visible:ms-outline-focus-width focus-visible:ms-outline-offset-focus-width-inward focus-visible:ms-outline-focus';

/**
 * `Combobox`/`MultiCombobox` listbox options. The active option never gets DOM
 * focus (`aria-activedescendant`), so apply this whenever it is active.
 */
export const ACTIVE_OPTION_OUTLINE =
	'ms-outline-focus-width ms-outline-offset-focus-width-inward ms-outline-focus';
