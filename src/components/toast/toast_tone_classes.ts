import { type AlertTone } from '#components/alert/alert_tone';

/**
 * The tone of a toast: like an `Alert`, except that the border reads
 * `--ms-floating-border-color` and falls back to the border colour of the
 * tone, so a theme that sets the hook flattens the borders and one that does
 * not keeps them.
 */
export const TOAST_TONE_CLASSES: Record<AlertTone, string> = {
	info: 'ms-toast-border-info ms-bg-info-soft ms-text-info-ink',
	success: 'ms-toast-border-success ms-bg-success-soft ms-text-success-ink',
	warning: 'ms-toast-border-warning ms-bg-warning-soft ms-text-warning-ink',
	danger: 'ms-toast-border-danger ms-bg-danger-soft ms-text-danger-ink',
};
