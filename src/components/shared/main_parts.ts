import { mainPartsOf } from '#components/shared/main_parts_of';
import type { UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';

/**
 * The main parts of each component (panel, backdrop, header, content, footer,
 * list, trigger, field, box, mark...) with the class prop that styles each one
 * (spec 7, Q2). Every other styled element is reached by its `data-ms-slot`
 * in CSS. A test checks that each class prop exists in the defaults type, that
 * it is a prop the provider can set, and that its class lands on the element
 * carrying the slot.
 */
export const MAIN_PARTS: Readonly<
	Record<keyof UIComponentDefaults, Readonly<Record<string, string>>>
> = {
	Alert: mainPartsOf<'Alert'>({
		alert: 'className',
		'alert-title': 'titleClassName',
		'alert-actions': 'actionsClassName',
		'alert-dismiss': 'dismissButtonClassName',
	}),
	AppBar: mainPartsOf<'AppBar'>({
		'app-bar': 'className',
		'app-bar-start': 'startClassName',
		'app-bar-title': 'titleClassName',
		'app-bar-end': 'endClassName',
	}),
	Avatar: mainPartsOf<'Avatar'>({ avatar: 'className' }),
	Badge: mainPartsOf<'Badge'>({ badge: 'className' }),
	BottomSheet: mainPartsOf<'BottomSheet'>({
		'bottom-sheet-backdrop': 'backdropClassName',
		'bottom-sheet-panel': 'panelClassName',
		'bottom-sheet-header': 'headerClassName',
		'bottom-sheet-content': 'className',
		'bottom-sheet-footer': 'footerClassName',
		'bottom-sheet-close': 'closeButtonClassName',
		'bottom-sheet-expand': 'expandButtonClassName',
	}),
	Button: mainPartsOf<'Button'>({ button: 'className' }),
	Card: mainPartsOf<'Card'>({
		card: 'className',
		'card-header': 'headerClassName',
	}),
	CharacterCount: mainPartsOf<'CharacterCount'>({
		'character-count': 'className',
	}),
	Checkbox: mainPartsOf<'Checkbox'>({
		checkbox: 'wrapperClassName',
		'checkbox-box': 'className',
	}),
	CheckboxOptions: mainPartsOf<'CheckboxOptions'>({
		'checkbox-options': 'wrapperClassName',
		'checkbox-options-option': 'className',
	}),
	Chip: mainPartsOf<'Chip'>({ chip: 'className' }),
	Combobox: mainPartsOf<'Combobox'>({
		combobox: 'wrapperClassName',
		'combobox-field': 'className',
		'combobox-dropdown': 'dropdownClassName',
	}),
	ConfirmModal: mainPartsOf<'ConfirmModal'>({
		'confirm-modal-backdrop': 'backdropClassName',
		'confirm-modal-panel': 'panelClassName',
		'confirm-modal-header': 'headerClassName',
		'confirm-modal-content': 'className',
		'confirm-modal-footer': 'footerClassName',
		'confirm-modal-close': 'closeButtonClassName',
		'confirm-modal-confirm': 'confirmButtonClassName',
		'confirm-modal-cancel': 'cancelButtonClassName',
	}),
	ContextMenu: mainPartsOf<'ContextMenu'>({
		'context-menu': 'className',
		'context-menu-panel': 'panelClassName',
	}),
	CopyButton: mainPartsOf<'CopyButton'>({ 'copy-button': 'className' }),
	Drawer: mainPartsOf<'Drawer'>({
		'drawer-backdrop': 'backdropClassName',
		'drawer-panel': 'panelClassName',
		'drawer-header': 'headerClassName',
		'drawer-content': 'className',
		'drawer-footer': 'footerClassName',
		'drawer-close': 'closeButtonClassName',
		'drawer-resize-handle': 'resizeHandleClassName',
	}),
	Highlight: mainPartsOf<'Highlight'>({ 'highlight-mark': 'markClassName' }),
	IconButton: mainPartsOf<'IconButton'>({ 'icon-button': 'className' }),
	Input: mainPartsOf<'Input'>({
		input: 'wrapperClassName',
		'input-field': 'className',
	}),
	Kbd: mainPartsOf<'Kbd'>({ kbd: 'className' }),
	Menu: mainPartsOf<'Menu'>({
		menu: 'className',
		'menu-panel': 'panelClassName',
	}),
	MenuGroup: mainPartsOf<'MenuGroup'>({
		'menu-group': 'wrapperClassName',
		'menu-group-label': 'className',
	}),
	MenuItem: mainPartsOf<'MenuItem'>({ 'menu-item': 'className' }),
	MenuSeparator: mainPartsOf<'MenuSeparator'>({
		'menu-separator': 'className',
	}),
	Modal: mainPartsOf<'Modal'>({
		'modal-backdrop': 'backdropClassName',
		'modal-panel': 'panelClassName',
		'modal-header': 'headerClassName',
		'modal-content': 'className',
		'modal-footer': 'footerClassName',
		'modal-close': 'closeButtonClassName',
	}),
	MultiCombobox: mainPartsOf<'MultiCombobox'>({
		'multi-combobox': 'wrapperClassName',
		'multi-combobox-field': 'className',
		'multi-combobox-dropdown': 'dropdownClassName',
	}),
	NavRail: mainPartsOf<'NavRail'>({ 'nav-rail': 'className' }),
	NavRailLink: mainPartsOf<'NavRailLink'>({ 'nav-rail-link': 'className' }),
	NavRailButton: mainPartsOf<'NavRailButton'>({
		'nav-rail-button': 'className',
	}),
	NavRailMenu: mainPartsOf<'NavRailMenu'>({
		'nav-rail-menu-button': 'className',
		'nav-rail-menu-panel': 'panelClassName',
	}),
	Notice: mainPartsOf<'Notice'>({
		notice: 'className',
		'notice-content': 'contentClassName',
		'notice-actions': 'actionsClassName',
		'notice-dismiss': 'dismissButtonClassName',
	}),
	Popover: mainPartsOf<'Popover'>({
		popover: 'className',
		'popover-panel': 'panelClassName',
	}),
	RadioOptions: mainPartsOf<'RadioOptions'>({
		'radio-options': 'wrapperClassName',
		'radio-options-option': 'className',
	}),
	SegmentedControl: mainPartsOf<'SegmentedControl'>({
		'segmented-control': 'className',
	}),
	Select: mainPartsOf<'Select'>({
		select: 'wrapperClassName',
		'select-field': 'className',
	}),
	Sidebar: mainPartsOf<'Sidebar'>({
		sidebar: 'className',
		'sidebar-header': 'headerClassName',
		'sidebar-content': 'contentClassName',
		'sidebar-footer': 'footerClassName',
		'sidebar-overlay-panel': 'overlayClassName',
		'sidebar-overlay-backdrop': 'backdropClassName',
		'sidebar-overlay-close': 'closeButtonClassName',
		'sidebar-resize-handle': 'resizeHandleClassName',
	}),
	SidebarToggle: mainPartsOf<'SidebarToggle'>({
		'sidebar-toggle': 'className',
	}),
	SidebarLink: mainPartsOf<'SidebarLink'>({
		'sidebar-link': 'className',
	}),
	SidebarButton: mainPartsOf<'SidebarButton'>({
		'sidebar-button': 'className',
	}),
	SidebarMenu: mainPartsOf<'SidebarMenu'>({
		'sidebar-menu-button': 'className',
		'sidebar-menu-panel': 'panelClassName',
	}),
	SidebarSection: mainPartsOf<'SidebarSection'>({
		'sidebar-section': 'className',
		'sidebar-section-title': 'titleClassName',
	}),
	SidePanel: mainPartsOf<'SidePanel'>({
		'side-panel': 'panelClassName',
		'side-panel-header': 'headerClassName',
		'side-panel-content': 'className',
		'side-panel-footer': 'footerClassName',
		'side-panel-collapse': 'collapseButtonClassName',
		'side-panel-resize-handle': 'resizeHandleClassName',
	}),
	Spinner: mainPartsOf<'Spinner'>({
		spinner: 'className',
		'spinner-icon': 'iconClassName',
		'spinner-label': 'labelClassName',
	}),
	SplitButton: mainPartsOf<'SplitButton'>({
		'split-button': 'className',
		'split-button-main': 'mainButtonClassName',
		'split-button-trigger': 'menuButtonClassName',
	}),
	Switch: mainPartsOf<'Switch'>({
		switch: 'wrapperClassName',
		'switch-track': 'className',
	}),
	TabBar: mainPartsOf<'TabBar'>({ 'tab-bar': 'className' }),
	TabBarLink: mainPartsOf<'TabBarLink'>({ 'tab-bar-link': 'className' }),
	TabBarButton: mainPartsOf<'TabBarButton'>({ 'tab-bar-button': 'className' }),
	Tabs: mainPartsOf<'Tabs'>({
		tabs: 'className',
		'tabs-list': 'tabListClassName',
		'tabs-tab': 'tabClassName',
		'tabs-panel': 'panelClassName',
	}),
	Textarea: mainPartsOf<'Textarea'>({
		textarea: 'wrapperClassName',
		'textarea-field': 'className',
	}),
	ThemeToggle: mainPartsOf<'ThemeToggle'>({ 'theme-toggle': 'className' }),
	Toaster: mainPartsOf<'Toaster'>({
		toaster: 'className',
		'toaster-item': 'toastClassName',
	}),
	Toolbar: mainPartsOf<'Toolbar'>({ toolbar: 'className' }),
	Tooltip: mainPartsOf<'Tooltip'>({
		tooltip: 'className',
		'tooltip-panel': 'panelClassName',
	}),
};
