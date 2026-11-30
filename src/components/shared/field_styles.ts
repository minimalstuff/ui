import { FIELD_FOCUS_RING } from '#components/shared/focus_styles';
import { CONTROL_BG, CONTROL_BORDER } from '#components/shared/surface_tokens';

/** Chrome shared by every text-entry control (Input, Textarea, Select, Combobox). */
export const FIELD_TEXT_COLORS = 'ms-text-ink placeholder:ms-text-ink-subtle';

export const BASE_INPUT_STYLES = `ms-scheme ms-w-full ms-border ${CONTROL_BORDER} ${CONTROL_BG} ${FIELD_TEXT_COLORS} ${FIELD_FOCUS_RING} ms-transition-all ms-duration-200 disabled:ms-opacity-50 disabled:ms-cursor-not-allowed`;

export const FIELD_LABEL_TEXT = 'ms-text-sm ms-font-medium ms-text-ink-muted';
export const FIELD_REQUIRED_MARK = 'ms-text-danger-ink ms-ml-1';
export const FIELD_DESCRIPTION_TEXT = 'ms-text-xs ms-text-ink-subtle';
export const FIELD_ERROR_TEXT = 'ms-text-xs ms-text-danger-ink';
export const FIELD_ERROR_BORDER = 'ms-border-danger-ink';
