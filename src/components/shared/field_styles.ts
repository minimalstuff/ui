import {
	FIELD_FOCUS_RING,
	FIELD_FOCUS_RING_COLOR,
	FIELD_FOCUS_RING_ERROR,
} from '#components/shared/focus_styles';
import { CONTROL_BG, CONTROL_BORDER } from '#components/shared/surface_tokens';

/** Chrome shared by every text-entry control (Input, Textarea, Select, Combobox). */
export const FIELD_TEXT_COLORS = 'ms-text-ink placeholder:ms-text-ink-subtle';

export const BASE_INPUT_STYLES = `ms-scheme ms-font-base ms-w-full ms-border ${CONTROL_BG} ${FIELD_TEXT_COLORS} ${FIELD_FOCUS_RING} ms-transition-all ms-duration-normal disabled:ms-opacity-disabled disabled:ms-cursor-not-allowed`;

export const FIELD_LABEL_TEXT = 'ms-text-sm ms-font-medium ms-text-ink-muted';
export const FIELD_REQUIRED_MARK = 'ms-text-danger-ink ms-ml-1';
export const FIELD_DESCRIPTION_TEXT = 'ms-text-xs ms-text-ink-subtle';
export const FIELD_ERROR_TEXT = 'ms-text-xs ms-text-danger-ink';
export const FIELD_ERROR_BORDER = 'ms-border-danger-ink';

/**
 * The border and ring colours of a text-entry control. A field has one of the
 * two states, never both classes: two border or ring colours on one element
 * would be settled by the order of the stylesheet.
 */
export function getFieldStateClasses(hasError: boolean): string {
	return hasError
		? `${FIELD_ERROR_BORDER} ${FIELD_FOCUS_RING_ERROR}`
		: `${CONTROL_BORDER} ${FIELD_FOCUS_RING_COLOR}`;
}
