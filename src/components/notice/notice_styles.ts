import { type AlertTone } from '#components/alert/alert_tone';

export const NOTICE_BORDER_CLASSES: Record<AlertTone, string> = {
	info: 'ms-notice-border-info',
	success: 'ms-notice-border-success',
	warning: 'ms-notice-border-warning',
	danger: 'ms-notice-border-danger',
};

export const NOTICE_ACCENT_CLASSES: Record<AlertTone, string> = {
	info: 'ms-notice-accent-info',
	success: 'ms-notice-accent-success',
	warning: 'ms-notice-accent-warning',
	danger: 'ms-notice-accent-danger',
};

export const NOTICE_DEFAULT_ICONS: Record<AlertTone, string> = {
	info: 'ms-icon-info',
	success: 'ms-icon-success',
	warning: 'ms-icon-warning',
	danger: 'ms-icon-danger',
};
