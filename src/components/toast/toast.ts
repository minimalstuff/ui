import { type AlertTone } from '#components/alert/alert_tone';
import { generateToastId } from '#components/toast/toast_id';
import {
	type ToastFunction,
	type ToastMessageOptions,
} from '#components/toast/toast_types';
import { useToastStore } from '#stores/toast_store/toast_store';
import { type ToastStoreInput } from '#stores/toast_store/toast_store_entries';

const DEFAULT_TOAST_MESSAGE_DURATION_MS = 5000;

const PERSISTENT_TONES: readonly AlertTone[] = ['warning', 'danger'];

type ToastAppearance = Pick<ToastStoreInput, 'tone' | 'isLoading'>;

function resolveDuration(
	{ tone, isLoading }: Readonly<ToastAppearance>,
	options: Readonly<ToastMessageOptions>
): number {
	if (options.duration !== undefined) return options.duration;
	if (isLoading || PERSISTENT_TONES.includes(tone) || options.action) {
		return Infinity;
	}
	return DEFAULT_TOAST_MESSAGE_DURATION_MS;
}

function showMessage(
	appearance: Readonly<ToastAppearance>,
	message: string,
	options: Readonly<ToastMessageOptions> = {}
): string {
	const id = options.id ?? generateToastId();
	if (typeof window === 'undefined') return id;
	useToastStore.getState().showToast({
		id,
		message,
		description: options.description,
		...appearance,
		duration: resolveDuration(appearance, options),
		action: options.action,
	});
	return id;
}

function dismiss(id?: string): void {
	if (typeof window === 'undefined') return;
	useToastStore.getState().dismissToast(id);
}

/**
 * Shows a toast from anywhere (event handlers, services, outside React) and
 * returns its id. `toast(message)` shows an info toast; use `toast.success`,
 * `toast.warning` and `toast.error` for the other tones, `toast.loading` for
 * work in progress (replace it by showing another toast with its id), and
 * `toast.dismiss` to close one or all. Mount `<Toaster />` once at the app
 * root to render them. Calling it on the server does nothing but return the id.
 */
export const toast: ToastFunction = Object.assign(
	(message: string, options?: Readonly<ToastMessageOptions>) =>
		showMessage({ tone: 'info' }, message, options),
	{
		info: (message: string, options?: Readonly<ToastMessageOptions>) =>
			showMessage({ tone: 'info' }, message, options),
		success: (message: string, options?: Readonly<ToastMessageOptions>) =>
			showMessage({ tone: 'success' }, message, options),
		warning: (message: string, options?: Readonly<ToastMessageOptions>) =>
			showMessage({ tone: 'warning' }, message, options),
		error: (message: string, options?: Readonly<ToastMessageOptions>) =>
			showMessage({ tone: 'danger' }, message, options),
		loading: (message: string, options?: Readonly<ToastMessageOptions>) =>
			showMessage({ tone: 'info', isLoading: true }, message, options),
		dismiss,
	}
);
