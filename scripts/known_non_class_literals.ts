type KnownNonClassLiteral = {
	readonly filePath: string;
	readonly value: string;
	readonly reason: string;
};

const DOM_EVENT = 'DOM event name';
const STYLE_VALUE = 'value of an inline style property';
const FLOATING_STRATEGY = 'positioning strategy passed to floating-ui';
const CSS_PROPERTY_NAME = 'name of a CSS property read from a computed style';
const VARIANT_VALUE = 'value of a component prop, not a class';
const ARIA_ROLE = 'ARIA role';
const HTML_ELEMENT = 'HTML element name';
const WARNING_TEXT = 'text of a development warning';
const THEME_GROUP = 'name of a colour token group, not a class';

/**
 * String literals that only look like class strings: a utility word used as
 * a value, never as a class. One entry per literal and file, with the reason.
 */
const KNOWN_NON_CLASS_LITERALS: readonly KnownNonClassLiteral[] = [
	{
		filePath: 'src/components/shared/use_warn_accessible_label.ts',
		value: '" should start with the visible label "',
		reason: WARNING_TEXT,
	},
	{
		filePath: 'src/types/theme_group.ts',
		value: 'border',
		reason: THEME_GROUP,
	},
	{
		filePath: 'src/components/badge/badge_defaults.ts',
		value: 'outline',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/checkbox/checkbox_defaults.ts',
		value: 'inline',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/bottom_sheet/use_keyboard_inset.ts',
		value: 'resize',
		reason: DOM_EVENT,
	},
	{
		filePath: 'src/components/shared/dropdown_visible_range.ts',
		value: 'transform',
		reason: CSS_PROPERTY_NAME,
	},
	{
		filePath: 'src/components/shared/dropdown_visible_range.ts',
		value: 'filter',
		reason: CSS_PROPERTY_NAME,
	},
	{
		filePath: 'src/components/shared/dropdown_visible_range.ts',
		value: 'backdrop-filter',
		reason: CSS_PROPERTY_NAME,
	},
	{
		filePath: 'src/components/shared/dropdown_visible_range.ts',
		value: 'visible',
		reason: STYLE_VALUE,
	},
	{
		filePath: 'src/components/shared/listbox_option.tsx',
		value: 'absolute',
		reason: STYLE_VALUE,
	},
	{
		filePath: 'src/components/tooltip/tooltip_base.tsx',
		value: 'absolute',
		reason: STYLE_VALUE,
	},
	{
		filePath: 'src/components/modal/body_scroll_lock.ts',
		value: 'hidden',
		reason: STYLE_VALUE,
	},
	{
		filePath: 'src/components/modal/use_keyboard_scroll_region.ts',
		value: 'hidden',
		reason: STYLE_VALUE,
	},
	{
		filePath: 'src/components/toast/use_toast_timer.ts',
		value: 'hidden',
		reason: 'document.visibilityState value',
	},
	{
		filePath: 'src/components/context_menu/context_menu.tsx',
		value: 'fixed',
		reason: FLOATING_STRATEGY,
	},
	{
		filePath: 'src/components/menu/menu_base.tsx',
		value: 'fixed',
		reason: FLOATING_STRATEGY,
	},
	{
		filePath: 'src/components/popover/popover.tsx',
		value: 'fixed',
		reason: FLOATING_STRATEGY,
	},
	{
		filePath: 'src/components/tooltip/tooltip_base.tsx',
		value: 'fixed',
		reason: FLOATING_STRATEGY,
	},
	{
		filePath: 'src/components/bottom_sheet/bottom_sheet_styles.ts',
		value: 'fixed',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/modal/modal_shell.tsx',
		value: 'fixed',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/modal/modal_layout.ts',
		value: 'fixed',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/bottom_sheet/use_sheet_drag_core.ts',
		value: 'grow',
		reason: 'value of the data-dragging attribute',
	},
	{
		filePath: 'src/components/checkbox/checkbox.tsx',
		value: 'inline',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/shared/button_styles.ts',
		value: 'outline',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/badge/badge.tsx',
		value: 'outline',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/icon_button/icon_button_root.tsx',
		value: 'outline',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/modal/confirm_modal.tsx',
		value: 'outline',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/spinner/spinner_defaults.ts',
		value: 'ring',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/spinner/spinner_icon.tsx',
		value: 'ring',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/tabs/tab_button.tsx',
		value: 'tab',
		reason: ARIA_ROLE,
	},
	{
		filePath: 'src/components/shared/listbox_options.tsx',
		value: 'truncate',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/shared/option_label_overflow.ts',
		value: 'truncate',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/card/card_header.tsx',
		value: 'h2',
		reason: HTML_ELEMENT,
	},
	{
		filePath: 'src/components/card/card_header.tsx',
		value: 'h3',
		reason: HTML_ELEMENT,
	},
	{
		filePath: 'src/components/card/card_header.tsx',
		value: 'h4',
		reason: HTML_ELEMENT,
	},
	{
		filePath: 'src/components/tabs/use_tab_indicator_transition.ts',
		value: 'ease-out',
		reason: 'easing of a Web Animations API call',
	},
	{
		filePath: 'src/lib/theme_transition.ts',
		value: 'ease-in-out',
		reason: 'easing of a Web Animations API call',
	},
	{
		filePath: 'src/components/shared/panel_resize/use_viewport_width.ts',
		value: 'resize',
		reason: DOM_EVENT,
	},
	{
		filePath: 'src/components/ui_provider/ui_labels.ts',
		value: 'Drag or click to resize',
		reason: 'English UI label',
	},
	{
		filePath: 'src/components/sidebar/sidebar.tsx',
		value: 'hidden',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/sidebar/sidebar_collapsed_mode.ts',
		value: 'hidden',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/sidebar/sidebar_provider.tsx',
		value: 'hidden',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/sidebar/use_report_collapsed_mode.ts',
		value: 'hidden',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/sidebar/use_sidebar_appearance.ts',
		value: 'hidden',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/sidebar/use_sidebar_toggle_label.ts',
		value: 'hidden',
		reason: VARIANT_VALUE,
	},
	{
		filePath: 'src/components/sidebar/use_sidebar_narrowed_mode.ts',
		value: 'hidden',
		reason: VARIANT_VALUE,
	},
];

export function isKnownNonClassLiteral(
	filePath: string,
	value: string
): boolean {
	return KNOWN_NON_CLASS_LITERALS.some(
		(known) => known.filePath === filePath && known.value === value
	);
}
