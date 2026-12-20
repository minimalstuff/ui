import '#components/theme_toggle/theme_toggle.css';

import { useCallback, useRef } from 'react';

import { type IconButtonTooltip } from '#components/icon_button/icon_button_tooltip';
import { IconButtonWithTooltip } from '#components/icon_button/icon_button_with_tooltip';
import { type ButtonVariant } from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';
import { type ThemeToggleDefaults } from '#components/theme_toggle/theme_toggle_defaults';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { useLabels } from '#components/ui_provider/use_labels';
import { useIsClient } from '#hooks/use_is_client/use_is_client';
import { isWebKitGtk } from '#lib/is_webkit_gtk';
import { getNextTheme, switchTheme } from '#lib/theme_transition';
import { useThemeStore } from '#stores/theme_store/theme_store';
import { type Theme } from '#types/theme';

const THEME_ICON_CLASSES: Record<Theme, string> = {
	light: 'ms-icon-theme-light ms-theme-toggle-light',
	dark: 'ms-icon-theme-dark ms-theme-toggle-dark',
	system: 'ms-icon-theme-system ms-theme-toggle-system',
};

const UNSTYLED_THEME_ICON_CLASSES: Record<Theme, string> = {
	light: 'ms-icon-theme-light',
	dark: 'ms-icon-theme-dark',
	system: 'ms-icon-theme-system',
};

const FALLBACK_ICON_CLASS = 'ms-icon-theme-system ms-text-ink-subtle';
const UNSTYLED_FALLBACK_ICON_CLASS = 'ms-icon-theme-system';

type IconButtonStyleProps =
	| { unstyled: true }
	| { unstyled?: false; radius?: Radius; variant?: ButtonVariant };

function resolveIconButtonStyle(
	unstyled: boolean,
	radius: Radius | undefined,
	variant: ButtonVariant | undefined
): IconButtonStyleProps {
	if (unstyled) return { unstyled: true };
	return { radius, variant };
}

export interface ThemeToggleProps extends ThemeToggleDefaults {
	/**
	 * Animate the theme change with the View Transition API.
	 * Defaults to automatic: enabled, except on WebKitGTK where
	 * `startViewTransition` crashes the web process (2.54).
	 * `prefers-reduced-motion` is always respected.
	 */
	isTransitionEnabled?: boolean;
	/** Duration of the view transition, in milliseconds. */
	transitionDuration?: number;
	/** Easing of the view transition, as a CSS timing function. */
	transitionEasing?: string;
	/** Accessible name and tooltip text. Receives the theme the button switches to. */
	getAriaLabel?: (nextTheme: Theme) => string;
	/** Shows the accessible name as a tooltip. `true` for the defaults, or an object to position it. */
	tooltip?: IconButtonTooltip;
}

export type { ThemeToggleDefaults } from '#components/theme_toggle/theme_toggle_defaults';

function resolveIconClass(
	theme: Theme,
	isClient: boolean,
	unstyled: boolean
): string {
	if (unstyled) {
		return isClient
			? UNSTYLED_THEME_ICON_CLASSES[theme]
			: UNSTYLED_FALLBACK_ICON_CLASS;
	}
	return isClient ? THEME_ICON_CLASSES[theme] : FALLBACK_ICON_CLASS;
}

export function ThemeToggle(themeToggleProps: Readonly<ThemeToggleProps>) {
	const {
		isTransitionEnabled,
		transitionDuration,
		transitionEasing,
		size = 'md',
		unstyled = false,
		radius,
		variant,
		className,
		getAriaLabel,
		tooltip,
	} = useComponentDefaults('ThemeToggle', themeToggleProps);
	const theme = useThemeStore((state) => state.theme);
	const setTheme = useThemeStore((state) => state.setTheme);
	const labels = useLabels();
	const isClient = useIsClient();
	const buttonRef = useRef<HTMLButtonElement>(null);

	const nextTheme = getNextTheme(theme);

	const toggleTheme = useCallback(async () => {
		const element = buttonRef.current;

		const isTransitionActive =
			isTransitionEnabled ?? !isWebKitGtk(navigator.userAgent);

		if (element && isTransitionActive) {
			await switchTheme({
				theme: nextTheme,
				element,
				transitionDuration,
				transitionEasing,
				applyThemeCallback: setTheme,
			});
		} else {
			setTheme(nextTheme);
		}
	}, [
		nextTheme,
		isTransitionEnabled,
		transitionDuration,
		transitionEasing,
		setTheme,
	]);

	const iconClass = resolveIconClass(theme, isClient, unstyled);
	const styleProps = resolveIconButtonStyle(unstyled, radius, variant);

	return (
		<IconButtonWithTooltip
			ref={buttonRef}
			icon={iconClass}
			aria-label={(getAriaLabel ?? labels.switchTheme)(nextTheme)}
			size={size}
			{...styleProps}
			className={className}
			slotName="theme-toggle"
			tooltip={tooltip}
			onClick={() => {
				void toggleTheme();
			}}
		/>
	);
}
