import { type AlertTone } from '#components/alert/alert_tone';
import { type ButtonColor } from '#components/shared/button_styles';

export const ALERT_TONE_CLASSES: Record<AlertTone, string> = {
	info: 'ms-border-info-border ms-bg-info-soft ms-text-info-ink',
	success: 'ms-border-success-border ms-bg-success-soft ms-text-success-ink',
	warning: 'ms-border-warning-border ms-bg-warning-soft ms-text-warning-ink',
	danger: 'ms-border-danger-border ms-bg-danger-soft ms-text-danger-ink',
};

export const ALERT_ICON_COLOR_CLASSES: Record<AlertTone, string> = {
	info: 'ms-text-info-ink',
	success: 'ms-text-success-ink',
	warning: 'ms-text-warning-ink',
	danger: 'ms-text-danger-ink',
};

export const ALERT_DEFAULT_ICONS: Record<AlertTone, string> = {
	info: 'ms-i-mdi-information-outline',
	success: 'ms-i-mdi-check-circle-outline',
	warning: 'ms-i-mdi-alert-outline',
	danger: 'ms-i-mdi-alert-circle-outline',
};

export const ALERT_BUTTON_COLORS: Record<AlertTone, ButtonColor> = {
	info: 'primary',
	success: 'success',
	warning: 'warning',
	danger: 'danger',
};
