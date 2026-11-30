/**
 * Opt-in touch-target size: a consumer sets `--ms-control-min-height` (on
 * `:root`, or on a container to scope it) and every styled control grows to at
 * least that height. Unset, the fallback is `0px`, so nothing changes.
 */
export const CONTROL_MIN_HEIGHT = 'ms-min-h-[var(--ms-control-min-height,0px)]';

/** Same as `CONTROL_MIN_HEIGHT` plus the width, so an icon-only control stays square. */
export const CONTROL_MIN_SIZE = `${CONTROL_MIN_HEIGHT} ms-min-w-[var(--ms-control-min-height,0px)]`;

/** For a control that already has a 2.5rem minimum height: the larger of the two wins, so the existing minimum behaves as today when the variable is unset. */
export const CONTROL_MIN_HEIGHT_FROM_2_5_REM =
	'ms-min-h-[max(calc(var(--ms-spacing)_*_10),var(--ms-control-min-height,0px))]';
