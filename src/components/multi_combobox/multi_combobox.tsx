import clsx from 'clsx';
import {
	type ChangeEvent,
	type FocusEvent,
	type KeyboardEvent,
	type MouseEvent,
	type ReactElement,
	type ReactNode,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from 'react';

import { MultiComboboxCheckbox } from '#components/multi_combobox/multi_combobox_checkbox';
import { type MultiComboboxDefaults } from '#components/multi_combobox/multi_combobox_defaults';
import { BUTTON_COLOR_TOKENS } from '#components/shared/button_styles';
import { CONTROL_MIN_HEIGHT_FROM_2_5_REM } from '#components/shared/control_min_size';
import { Field } from '#components/shared/field';
import {
	BASE_INPUT_STYLES,
	getFieldStateClasses,
	FIELD_TEXT_COLORS,
} from '#components/shared/field_styles';
import {
	ACTIVE_ITEM_FOCUS_OUTLINE,
	BUTTON_FOCUS_OUTLINE,
} from '#components/shared/focus_styles';
import { hasModifierKey } from '#components/shared/has_modifier_key';
import { joinIds } from '#components/shared/join_ids';
import type { ListboxOptionData } from '#components/shared/listbox_option';
import { getListboxOptionId } from '#components/shared/listbox_option_id';
import {
	ListboxOptions,
	type ListboxOptionState,
} from '#components/shared/listbox_options';
import { readListboxPageSize } from '#components/shared/listbox_page_size';
import { isWindowedListbox } from '#components/shared/listbox_window';
import { getPanelRadiusClass, getRadiusClass } from '#components/shared/radius';
import {
	FLOATING_BG,
	FLOATING_BORDER,
} from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { useActiveOption } from '#components/shared/use_active_option';
import { useControlledState } from '#components/shared/use_controlled_state';
import { useDropdownViewportFit } from '#components/shared/use_dropdown_viewport_fit';
import { useFieldIds } from '#components/shared/use_field_ids';
import { useStableCallback } from '#components/shared/use_stable_callback';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { useLabels } from '#components/ui_provider/use_labels';

export type { MultiComboboxDefaults } from '#components/multi_combobox/multi_combobox_defaults';

const DEFAULT_MAX_DISPLAYED_VALUES = 2;
const OPTION_ROW_CLASSES = 'ms-flex ms-items-center ms-gap-2';

export interface MultiComboboxOption {
	value: string;
	label: string;
}

export interface MultiComboboxProps extends MultiComboboxDefaults {
	/** Long lists render faster when the array keeps the same identity between renders (memoize it), and when `optionLabelOverflow` is not `'wrap'`. */
	options: readonly MultiComboboxOption[];
	/**
	 * Decides whether an option matches the text typed in the search field.
	 * Replaces the default case-insensitive "label contains the query" match,
	 * for example to ignore accents.
	 */
	filterOption?: (option: MultiComboboxOption, query: string) => boolean;
	/** Label above the trigger. Without it, give an `aria-label`. */
	label?: string | ReactNode;
	/** Help text below the trigger. */
	description?: string | ReactNode;
	/** Accessible name when there is no visible `label`. */
	'aria-label'?: string;
	/** Error message below the trigger; it also marks the field as invalid. */
	error?: string;
	/** Text shown on the trigger while nothing is selected. */
	placeholder?: string;
	/** Placeholder of the search field in the dropdown. */
	searchPlaceholder?: string;
	/** Text announced and shown when the search matches no option. */
	noResultsText?: string;
	/** Accessible name of the button on the trigger that clears the selection. */
	clearLabel?: string;
	/** Label of the Clear button in the dropdown footer. */
	clearText?: string;
	/** Caps how many options can be selected at once; the others turn disabled once it is reached. */
	maxSelectedValues?: number;
	/** Disables an option, given its value and the current selection, for example to forbid two opposite choices. */
	isOptionDisabled?: (
		optionValue: string,
		selectedValues: readonly string[]
	) => boolean;
	/** How many pills the trigger shows before the rest collapses into a "+N more" chip. Defaults to 2. */
	maxDisplayedValues?: number;
	/** Text of the chip that stands for the hidden pills, given how many are hidden. */
	formatOverflowCount?: (hiddenCount: number) => string;
	/** Summary of the selection read to screen readers, given how many options are selected. */
	formatSelectedCount?: (selectedCount: number) => string;
	/** Hint about the cap read to screen readers, given `maxSelectedValues`. */
	formatMaxSelectedHint?: (maxSelectedValues: number) => string;
	/** Disables the trigger. */
	disabled?: boolean;
	/** Marks the field as required, with a mark after the label. */
	required?: boolean;
	/** The selected values, for a controlled combobox. */
	values?: readonly string[];
	/** The values selected at first, for an uncontrolled combobox. */
	defaultValues?: readonly string[];
	/** Called with the whole selection each time an option is toggled or the selection is cleared. */
	onChange?: (values: readonly string[]) => void;
	/**
	 * Fires with the final selection whenever the user is done editing:
	 * when the dropdown closes (Escape, outside click, focus leaving the
	 * wrapper), and when the selection is cleared from the trigger's X
	 * button while the dropdown is closed.
	 */
	onDropdownClose?: (values: readonly string[]) => void;
	/** Id of the trigger, which the label points to. Generated when absent. */
	id?: string;
}

/**
 * An option is disabled either because the caller's `isOptionDisabled`
 * rejects it, or because `maxSelectedValues` is already reached and this
 * option is not one of the currently selected ones.
 */
function resolveIsOptionDisabled(
	optionValue: string,
	selectedValues: readonly string[],
	selectedValueSet: ReadonlySet<string>,
	maxSelectedValues: number | undefined,
	isOptionDisabled:
		| ((optionValue: string, selectedValues: readonly string[]) => boolean)
		| undefined
): boolean {
	if (isOptionDisabled?.(optionValue, selectedValues)) return true;
	if (maxSelectedValues === undefined) return false;
	if (selectedValueSet.has(optionValue)) return false;
	return selectedValues.length >= maxSelectedValues;
}

function toggleSelectedValue(
	selectedValues: readonly string[],
	selectedValueSet: ReadonlySet<string>,
	optionValue: string
): readonly string[] {
	return selectedValueSet.has(optionValue)
		? selectedValues.filter((value) => value !== optionValue)
		: [...selectedValues, optionValue];
}

interface DisplayedPills {
	visibleOptions: readonly MultiComboboxOption[];
	hiddenCount: number;
}

/**
 * Splits the selected options into the pills shown on the trigger and the
 * count hidden behind the overflow chip, keeping the total number of slots at
 * `maxDisplayedValues`.
 */
function resolveDisplayedPills(
	selectedOptions: readonly MultiComboboxOption[],
	maxDisplayedValues: number
): DisplayedPills {
	if (selectedOptions.length <= maxDisplayedValues) {
		return { visibleOptions: selectedOptions, hiddenCount: 0 };
	}
	const visibleCount = Math.max(maxDisplayedValues - 1, 0);
	return {
		visibleOptions: selectedOptions.slice(0, visibleCount),
		hiddenCount: selectedOptions.length - visibleCount,
	};
}

function resolveSearchFieldName(
	label: ReactNode,
	ariaLabel: string | undefined,
	searchText: string
): string {
	if (typeof label === 'string') return `${label}, ${searchText}`;
	if (ariaLabel) return `${ariaLabel}, ${searchText}`;
	return searchText;
}

const PILL_CLASSES =
	'ms-inline-flex ms-items-center ms-rounded-pill ms-bg-neutral-soft ms-px-2 ms-py-0.5 ms-text-xs ms-text-ink';

/**
 * Multi-select combobox: a trigger button showing the selected options as
 * pills opens a searchable dropdown of checkbox-style options. Selecting an
 * option never closes the dropdown, unlike the single-select `Combobox`.
 */
export function MultiCombobox(
	multiComboboxProps: Readonly<MultiComboboxProps>
): ReactElement {
	const {
		options,
		filterOption,
		label,
		description,
		'aria-label': ariaLabel,
		error,
		placeholder,
		searchPlaceholder,
		noResultsText,
		clearLabel,
		clearText,
		maxSelectedValues,
		isOptionDisabled,
		maxDisplayedValues = DEFAULT_MAX_DISPLAYED_VALUES,
		formatOverflowCount,
		formatSelectedCount,
		formatMaxSelectedHint,
		radius,
		unstyled = false,
		disabled = false,
		required = false,
		className,
		wrapperClassName,
		dropdownClassName,
		optionLabelOverflow = 'wrap',
		values,
		defaultValues = [],
		onChange,
		onDropdownClose,
		id,
	} = useComponentDefaults('MultiCombobox', multiComboboxProps);
	const labels = useLabels();
	const { fieldId, errorId, descriptionId, labelId } = useFieldIds(id);
	const listboxId = `${fieldId}-listbox`;
	const maxHintId = `${fieldId}-max-hint`;
	const selectionSummaryId = `${fieldId}-selection`;
	const hasExplicitTriggerName = label !== undefined || Boolean(ariaLabel);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const wrapperRef = useRef<HTMLDivElement>(null);
	const searchInputRef = useRef<HTMLInputElement>(null);
	const listboxRef = useRef<HTMLUListElement>(null);

	const [selectedValues, setSelectedValues] = useControlledState(
		values,
		defaultValues
	);

	const [query, setQuery] = useState('');
	const [isOpen, setIsOpen] = useState(false);
	const { layerRef, panelRef } = useDropdownViewportFit(isOpen);

	const selectedValueSet = useMemo(
		() => new Set(selectedValues),
		[selectedValues]
	);

	const lowercasedLabels = useMemo(
		() =>
			filterOption ? [] : options.map((option) => option.label.toLowerCase()),
		[options, filterOption]
	);

	const filteredOptions = useMemo(() => {
		const normalizedQuery = query.trim().toLowerCase();
		if (!normalizedQuery) return options;
		if (filterOption) {
			return options.filter((option) => filterOption(option, query));
		}
		return options.filter((_, index) =>
			lowercasedLabels[index].includes(normalizedQuery)
		);
	}, [options, filterOption, lowercasedLabels, query]);

	const {
		activeIndex,
		activeOptionId,
		move: moveActiveOption,
		moveWithinBounds: moveActiveOptionWithinBounds,
		first: firstActiveOption,
		last: lastActiveOption,
		reset: resetActiveOption,
	} = useActiveOption({
		optionCount: filteredOptions.length,
		getOptionId: (index) => getListboxOptionId(listboxId, index),
		isOpen,
	});

	const selectedOptions = useMemo(
		() => options.filter((option) => selectedValueSet.has(option.value)),
		[options, selectedValueSet]
	);
	const hasSelectionSummary =
		hasExplicitTriggerName && selectedOptions.length > 0;

	const { visibleOptions, hiddenCount } = resolveDisplayedPills(
		selectedOptions,
		maxDisplayedValues
	);

	const openDropdown = () => {
		if (disabled) return;
		setIsOpen(true);
	};

	const closeDropdown = useCallback(() => {
		setIsOpen(false);
		setQuery('');
		resetActiveOption();
		onDropdownClose?.(selectedValues);
	}, [resetActiveOption, onDropdownClose, selectedValues]);

	const toggleOpen = () => {
		if (isOpen) closeDropdown();
		else openDropdown();
	};

	const toggleOption = (optionValue: string) => {
		const isDisabled = resolveIsOptionDisabled(
			optionValue,
			selectedValues,
			selectedValueSet,
			maxSelectedValues,
			isOptionDisabled
		);
		if (isDisabled) return;
		const nextValues = toggleSelectedValue(
			selectedValues,
			selectedValueSet,
			optionValue
		);
		setSelectedValues(nextValues);
		onChange?.(nextValues);
	};

	const clearSelection = () => {
		setSelectedValues([]);
		onChange?.([]);
	};

	const handleTriggerClearClick = (event: MouseEvent) => {
		event.stopPropagation();
		clearSelection();
		if (!isOpen) onDropdownClose?.([]);
		triggerRef.current?.focus();
	};

	const handleFooterClearClick = () => {
		clearSelection();
		searchInputRef.current?.focus();
	};

	const handleTriggerClick = () => {
		if (disabled) return;
		toggleOpen();
	};

	const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
		setQuery(event.target.value);
		resetActiveOption();
	};

	const handleArrowDown = (event: KeyboardEvent<HTMLElement>) => {
		event.preventDefault();
		if (!isOpen) {
			openDropdown();
			firstActiveOption();
			return;
		}
		moveActiveOption(1);
	};

	const handleArrowUp = (event: KeyboardEvent<HTMLElement>) => {
		event.preventDefault();
		if (!isOpen) {
			openDropdown();
			lastActiveOption();
			return;
		}
		moveActiveOption(-1);
	};

	const handleEnter = (event: KeyboardEvent<HTMLElement>) => {
		if (!isOpen) return;
		event.preventDefault();
		const option = filteredOptions[activeIndex];
		if (option) toggleOption(option.value);
	};

	const handleEscape = (event: KeyboardEvent<HTMLElement>) => {
		if (!isOpen) return;
		event.preventDefault();
		closeDropdown();
		triggerRef.current?.focus();
	};

	const handlePage = (event: KeyboardEvent<HTMLElement>, direction: 1 | -1) => {
		if (!isOpen || hasModifierKey(event)) return;
		event.preventDefault();
		moveActiveOptionWithinBounds(
			direction * readListboxPageSize(listboxRef.current, activeIndex)
		);
	};

	const handleOptionClick = useStableCallback((option: ListboxOptionData) => {
		toggleOption(option.value);
	});

	const getOptionState = (option: ListboxOptionData): ListboxOptionState => ({
		isSelected: selectedValueSet.has(option.value),
		isDisabled: resolveIsOptionDisabled(
			option.value,
			selectedValues,
			selectedValueSet,
			maxSelectedValues,
			isOptionDisabled
		),
		className: OPTION_ROW_CLASSES,
	});

	const renderOptionContent = useCallback(
		(option: ListboxOptionData, isSelected: boolean, isTruncated: boolean) => (
			<>
				<MultiComboboxCheckbox
					isSelected={isSelected}
					unstyled={unstyled}
					radius={radius}
				/>
				{isTruncated ? (
					<span className="ms-min-w-0 ms-truncate">{option.label}</span>
				) : (
					option.label
				)}
			</>
		),
		[unstyled, radius]
	);

	const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (event.key === 'PageDown') return handlePage(event, 1);
		if (event.key === 'PageUp') return handlePage(event, -1);
		if (event.key === 'ArrowDown') return handleArrowDown(event);
		if (event.key === 'ArrowUp') return handleArrowUp(event);
		if (event.key === 'Enter') return handleEnter(event);
		if (event.key === 'Escape') return handleEscape(event);
	};

	const handleWrapperBlur = (event: FocusEvent<HTMLDivElement>) => {
		if (!isOpen) return;
		const nextFocusTarget = event.relatedTarget;
		const staysInsideWrapper =
			nextFocusTarget instanceof Node &&
			wrapperRef.current?.contains(nextFocusTarget);
		if (staysInsideWrapper) return;
		closeDropdown();
	};

	const handlePanelMouseDown = (event: MouseEvent<HTMLDivElement>) => {
		if (event.target === searchInputRef.current) return;
		event.preventDefault();
	};

	useEffect(() => {
		if (!isOpen) return;
		const handleOutsideInteraction = (event: globalThis.MouseEvent) => {
			if (
				wrapperRef.current &&
				!wrapperRef.current.contains(event.target as Node)
			) {
				closeDropdown();
			}
		};
		document.addEventListener('mousedown', handleOutsideInteraction);
		return () =>
			document.removeEventListener('mousedown', handleOutsideInteraction);
	}, [isOpen, closeDropdown]);

	return (
		<Field
			fieldId={fieldId}
			errorId={errorId}
			descriptionId={descriptionId}
			label={label}
			description={description}
			error={error}
			required={required}
			wrapperClassName={wrapperClassName}
			slotPrefix="multi-combobox"
		>
			<div ref={wrapperRef} className="ms-relative" onBlur={handleWrapperBlur}>
				{hasSelectionSummary && (
					<span id={selectionSummaryId} className="ms-sr-only">
						{selectedOptions.map((option) => option.label).join(', ')}
					</span>
				)}
				<button
					ref={triggerRef}
					type="button"
					id={fieldId}
					role="combobox"
					disabled={disabled}
					aria-expanded={isOpen}
					aria-controls={listboxId}
					aria-haspopup="listbox"
					aria-invalid={!!error}
					aria-required={required || undefined}
					aria-describedby={joinIds(
						hasSelectionSummary && selectionSummaryId,
						Boolean(description) && descriptionId,
						error && errorId
					)}
					aria-labelledby={label && !ariaLabel ? labelId : undefined}
					aria-label={ariaLabel}
					onClick={handleTriggerClick}
					onKeyDown={handleKeyDown}
					className={clsx(
						'ms-w-full ms-flex ms-flex-wrap ms-items-center ms-gap-1 ms-text-left disabled:ms-opacity-disabled disabled:ms-cursor-not-allowed',
						!unstyled && [
							BASE_INPUT_STYLES,
							getRadiusClass(radius, 'control'),
							'ms-pl-3 ms-pr-8 ms-py-2 ms-text-sm',
							CONTROL_MIN_HEIGHT_FROM_2_5_REM,
						],
						!unstyled && getFieldStateClasses(Boolean(error)),
						className
					)}
					{...slotAttribute('multi-combobox-field')}
				>
					{selectedOptions.length === 0 ? (
						<span
							className={clsx(!unstyled && 'ms-text-ink-subtle')}
							{...slotAttribute('multi-combobox-placeholder')}
						>
							{placeholder}
						</span>
					) : (
						<>
							{visibleOptions.map((option) => (
								<span
									key={option.value}
									className={clsx(!unstyled && PILL_CLASSES)}
									{...slotAttribute('multi-combobox-chip')}
								>
									{option.label}
								</span>
							))}
							{hiddenCount > 0 && (
								<span
									className={clsx(!unstyled && PILL_CLASSES)}
									{...slotAttribute('multi-combobox-chip')}
								>
									{(formatOverflowCount ?? labels.overflowCount)(hiddenCount)}
								</span>
							)}
						</>
					)}
				</button>
				{!unstyled && selectedValues.length > 0 && !disabled && (
					<button
						type="button"
						aria-label={clearLabel ?? labels.clearSelection}
						onMouseDown={(event) => event.preventDefault()}
						onClick={handleTriggerClearClick}
						className={clsx(
							"ms-absolute ms-right-2.5 ms-top-1/2 -ms-translate-y-1/2 ms-w-4 ms-h-4 ms-text-ink-subtle hover:ms-text-ink-muted before:ms-content-[''] before:ms-absolute before:-ms-inset-1",
							BUTTON_FOCUS_OUTLINE,
							BUTTON_COLOR_TOKENS.primary.focusOutline
						)}
						{...slotAttribute('multi-combobox-clear')}
					>
						<span
							className="ms-icon-close ms-block ms-w-4 ms-h-4"
							aria-hidden
							{...slotAttribute('multi-combobox-clear-icon')}
						/>
					</button>
				)}
				{isOpen && (
					<div
						ref={layerRef}
						className="ms-fixed ms-z-50 ms-pointer-events-none"
					>
						<div
							ref={panelRef}
							onMouseDown={handlePanelMouseDown}
							className={clsx(
								'ms-absolute ms-top-full ms-pointer-events-auto ms-mt-1 ms-flex ms-flex-col',
								dropdownClassName ? 'ms-min-w-full' : 'ms-w-full',
								'ms-text-sm ms-shadow-floating',
								!unstyled && [
									'ms-border ms-overflow-hidden',
									'ms-scheme ms-font-base',
									FLOATING_BG,
									FLOATING_BORDER,
									getPanelRadiusClass(radius, 'floating'),
								],
								dropdownClassName
							)}
							{...slotAttribute('multi-combobox-dropdown')}
						>
							<input
								ref={searchInputRef}
								type="text"
								autoFocus
								role="combobox"
								aria-expanded="true"
								aria-autocomplete="list"
								aria-haspopup="listbox"
								autoComplete="off"
								value={query}
								onChange={handleSearchChange}
								onKeyDown={handleKeyDown}
								placeholder={searchPlaceholder ?? labels.search}
								aria-label={resolveSearchFieldName(
									label,
									ariaLabel,
									searchPlaceholder ?? labels.search
								)}
								aria-controls={listboxId}
								aria-activedescendant={activeOptionId}
								aria-describedby={
									maxSelectedValues !== undefined ? maxHintId : undefined
								}
								className={clsx(
									'ms-w-full',
									!unstyled && [
										'ms-px-3 ms-py-2 ms-border-b ms-bg-transparent',
										ACTIVE_ITEM_FOCUS_OUTLINE,
										FIELD_TEXT_COLORS,
										FLOATING_BORDER,
									]
								)}
								{...slotAttribute('multi-combobox-search')}
							/>
							{maxSelectedValues !== undefined && (
								<div
									id={maxHintId}
									className={clsx(
										'ms-px-3 ms-py-1 ms-text-xs',
										!unstyled && ['ms-border-b', FLOATING_BORDER],
										!unstyled && 'ms-text-ink-subtle'
									)}
									{...slotAttribute('multi-combobox-hint')}
								>
									{(formatMaxSelectedHint ?? labels.maxSelectedHint)(
										maxSelectedValues
									)}
								</div>
							)}
							<ListboxOptions
								ref={listboxRef}
								slotPrefix="multi-combobox"
								id={listboxId}
								options={filteredOptions}
								activeIndex={activeIndex}
								isWindowed={
									optionLabelOverflow !== 'wrap' &&
									isWindowedListbox(options.length)
								}
								labelOverflow={optionLabelOverflow}
								noResultsText={noResultsText ?? labels.noResults}
								aria-labelledby={label && !ariaLabel ? labelId : undefined}
								aria-label={ariaLabel}
								aria-multiselectable
								getOptionState={getOptionState}
								renderOptionContent={renderOptionContent}
								onOptionClick={handleOptionClick}
							/>
							{maxSelectedValues !== undefined && (
								<div
									className={clsx(
										'ms-flex ms-items-center ms-justify-between ms-px-3 ms-py-2',
										!unstyled && ['ms-border-t', FLOATING_BORDER]
									)}
									{...slotAttribute('multi-combobox-footer')}
								>
									<span
										className="ms-text-xs ms-text-ink-subtle"
										{...slotAttribute('multi-combobox-count')}
									>
										{(formatSelectedCount ?? labels.selectedCount)(
											selectedValues.length
										)}
									</span>
									<button
										type="button"
										disabled={selectedValues.length === 0}
										onClick={handleFooterClearClick}
										className="ms-text-xs ms-font-medium ms-text-primary-ink disabled:ms-opacity-disabled disabled:ms-cursor-not-allowed"
										{...slotAttribute('multi-combobox-clear-all')}
									>
										{clearText ?? labels.clear}
									</button>
								</div>
							)}
						</div>
					</div>
				)}
			</div>
		</Field>
	);
}
