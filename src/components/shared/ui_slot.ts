/**
 * Every `data-ms-slot` value the library renders. A slot names an element that
 * carries the library's styling, so an app can target it in CSS with
 * `[data-ms-slot="modal-panel"]`. Slot names are public API (semver).
 *
 * Naming rules:
 * - The root element of a component is named after the component in kebab
 *   case: `button`, `icon-button`, `split-button`, `modal`.
 * - A part is `<component>-<part>`, in kebab case: `modal-panel`, `tabs-list`.
 *   The name repeats the part named by the matching class prop when there is
 *   one (`panelClassName` and `modal-panel`).
 * - One element carries exactly one slot, so `[data-ms-slot="x"]` matches it
 *   exactly. When an element is both a part of a parent and the root of a
 *   component, as the close button of a `Modal` (an icon button), the parent's
 *   part name wins (`modal-close`, not `icon-button`): the library renders it
 *   as a part of the parent, which is also why the defaults of its own type do
 *   not reach it.
 * - The attribute is rendered whatever `unstyled` says, and a `data-ms-slot`
 *   prop from the caller never replaces it.
 * - Purely structural helpers (screen-reader text, positioning shells) carry
 *   no slot.
 */
export const UI_SLOT_NAMES = [
	'button',
	'button-icon',
	'button-spinner',
	'button-wrapper',
	'button-reason',
	'icon-button',
	'icon-button-icon',
	'split-button',
	'split-button-main',
	'split-button-trigger',
	'copy-button',
	'tooltip',
	'tooltip-panel',
	'tooltip-arrow',
	'modal',
	'modal-backdrop',
	'modal-panel',
	'modal-header',
	'modal-title',
	'modal-close',
	'modal-content',
	'modal-footer',
	'confirm-modal',
	'confirm-modal-backdrop',
	'confirm-modal-panel',
	'confirm-modal-header',
	'confirm-modal-title',
	'confirm-modal-icon',
	'confirm-modal-close',
	'confirm-modal-content',
	'confirm-modal-footer',
	'confirm-modal-confirm',
	'confirm-modal-cancel',
	'tabs',
	'tabs-list',
	'tabs-tab',
	'tabs-icon',
	'tabs-indicator',
	'tabs-panel',
	'input',
	'input-field',
	'input-label',
	'input-description',
	'input-error',
	'card',
	'card-header',
	'card-title',
	'card-description',
	'character-count',
	'character-count-value',
	'input-character-count',
	'textarea-character-count',
	'textarea',
	'textarea-field',
	'textarea-label',
	'textarea-description',
	'textarea-error',
	'select',
	'select-field',
	'select-chevron',
	'select-label',
	'select-description',
	'select-error',
	'checkbox',
	'checkbox-row',
	'checkbox-frame',
	'checkbox-box',
	'checkbox-icon',
	'checkbox-label-text',
	'checkbox-required',
	'checkbox-description',
	'checkbox-error',
	'switch',
	'switch-row',
	'switch-track',
	'switch-thumb',
	'switch-label-text',
	'switch-required',
	'switch-description',
	'switch-error',
	'checkbox-options',
	'checkbox-options-legend',
	'checkbox-options-required',
	'checkbox-options-list',
	'checkbox-options-error',
	'checkbox-options-option',
	'checkbox-options-option-indicator',
	'checkbox-options-option-check',
	'checkbox-options-option-heading',
	'checkbox-options-option-icon-color',
	'checkbox-options-option-icon',
	'checkbox-options-option-label',
	'checkbox-options-option-description',
	'radio-options',
	'radio-options-legend',
	'radio-options-required',
	'radio-options-list',
	'radio-options-error',
	'radio-options-option',
	'radio-options-option-indicator',
	'radio-options-option-dot',
	'radio-options-option-heading',
	'radio-options-option-icon-color',
	'radio-options-option-icon',
	'radio-options-option-label',
	'radio-options-option-description',
	'combobox',
	'combobox-field',
	'combobox-label',
	'combobox-description',
	'combobox-error',
	'combobox-search-icon',
	'combobox-clear',
	'combobox-clear-icon',
	'combobox-dropdown',
	'combobox-listbox',
	'combobox-option',
	'combobox-status',
	'multi-combobox',
	'multi-combobox-field',
	'multi-combobox-label',
	'multi-combobox-description',
	'multi-combobox-error',
	'multi-combobox-placeholder',
	'multi-combobox-chip',
	'multi-combobox-clear',
	'multi-combobox-clear-icon',
	'multi-combobox-dropdown',
	'multi-combobox-search',
	'multi-combobox-hint',
	'multi-combobox-listbox',
	'multi-combobox-option',
	'multi-combobox-status',
	'multi-combobox-option-checkbox',
	'multi-combobox-option-check',
	'multi-combobox-footer',
	'multi-combobox-count',
	'multi-combobox-clear-all',
] as const;

export type UISlotName = (typeof UI_SLOT_NAMES)[number];

/**
 * The attributes of a slot, to spread on the element after every prop the
 * caller can reach, so the caller cannot replace it.
 */
export function slotAttribute(slotName: UISlotName): {
	readonly 'data-ms-slot': UISlotName;
} {
	return { 'data-ms-slot': slotName };
}
