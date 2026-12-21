import clsx from 'clsx';
import {
	type KeyboardEvent,
	type MouseEvent,
	type ReactNode,
	useMemo,
	useRef,
	useState,
} from 'react';

import { type ComboboxDefaults } from '#components/combobox/combobox_defaults';
import { BUTTON_COLOR_TOKENS } from '#components/shared/button_styles';
import { CONTROL_MIN_HEIGHT } from '#components/shared/control_min_size';
import { Field } from '#components/shared/field';
import {
	BASE_INPUT_STYLES,
	getFieldStateClasses,
} from '#components/shared/field_styles';
import { BUTTON_FOCUS_OUTLINE } from '#components/shared/focus_styles';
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
import { getRadiusClass } from '#components/shared/radius';
import { resolveNodeLabelledBy } from '#components/shared/resolve_node_labelled_by';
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

export type { OptionLabelOverflow } from '#components/shared/option_label_overflow';

export interface ComboboxOption {
	value: string;
	label: string;
}

export interface ComboboxProps extends ComboboxDefaults {
	/** Long lists render faster when the array keeps the same identity between renders (memoize it), and when `optionLabelOverflow` is not `'wrap'`. */
	options: readonly ComboboxOption[];
	/**
	 * Decides whether an option matches the text typed in the field. Replaces
	 * the default case-insensitive "label contains the query" match, for
	 * example to ignore accents.
	 */
	filterOption?: (option: ComboboxOption, query: string) => boolean;
	/** Label above the field. Without it, give an `aria-label`. */
	label?: string | ReactNode;
	/** Help text below the field. */
	description?: string | ReactNode;
	/** Accessible name when there is no visible `label`. */
	'aria-label'?: string;
	/** Error message below the field; it also marks the field as invalid. */
	error?: string;
	/** Text shown in the field while nothing is selected. */
	placeholder?: string;
	/** Text announced and shown when the typed query matches no option. */
	noResultsText?: string;
	/** Accessible name of the button that clears the selection. */
	clearLabel?: string;
	/** Disables the field. */
	disabled?: boolean;
	/** Marks the field as required, with a mark after the label. */
	required?: boolean;
	/** The selected option's value, for a controlled combobox. An empty string selects nothing. */
	value?: string;
	/** The option selected at first, for an uncontrolled combobox. */
	defaultValue?: string;
	/** Called with the value of the option the user picks, or an empty string when the selection is cleared. */
	onChange?: (value: string) => void;
	/** Id of the field, which the label points to. Generated when absent. */
	id?: string;
}

export type { ComboboxDefaults } from '#components/combobox/combobox_defaults';

function renderOptionLabel(option: ListboxOptionData): string {
	return option.label;
}

export function Combobox(comboboxProps: Readonly<ComboboxProps>) {
	const {
		options,
		filterOption,
		label,
		description,
		'aria-label': ariaLabel,
		error,
		placeholder,
		noResultsText,
		clearLabel,
		radius,
		unstyled = false,
		disabled = false,
		required = false,
		className,
		wrapperClassName,
		dropdownClassName,
		optionLabelOverflow = 'wrap',
		value,
		defaultValue = '',
		onChange,
		id,
	} = useComponentDefaults('Combobox', comboboxProps);
	const labels = useLabels();
	const {
		fieldId: comboboxId,
		errorId,
		descriptionId,
		labelId,
	} = useFieldIds(id);
	const listboxId = `${comboboxId}-listbox`;
	const inputRef = useRef<HTMLInputElement>(null);
	const listboxRef = useRef<HTMLUListElement>(null);

	const [selectedValue, setSelectedValue] = useControlledState(
		value,
		defaultValue
	);
	const selectedOption = options.find((opt) => opt.value === selectedValue);

	const [query, setQuery] = useState('');
	const [isFiltering, setIsFiltering] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const { layerRef, panelRef } = useDropdownViewportFit(isOpen);

	const lowercasedLabels = useMemo(
		() =>
			filterOption ? [] : options.map((option) => option.label.toLowerCase()),
		[options, filterOption]
	);

	const filteredOptions = useMemo(() => {
		if (!isFiltering) return options;
		if (filterOption) {
			return options.filter((option) => filterOption(option, query));
		}
		const normalizedQuery = query.toLowerCase();
		return options.filter((_, index) =>
			lowercasedLabels[index].includes(normalizedQuery)
		);
	}, [options, filterOption, lowercasedLabels, isFiltering, query]);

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

	const isWindowed =
		optionLabelOverflow !== 'wrap' && isWindowedListbox(options.length);
	const selectedOptionIndex = filteredOptions.findIndex(
		(option) => option.value === selectedValue
	);

	const displayValue = isOpen ? query : (selectedOption?.label ?? '');

	const openDropdown = () => {
		if (disabled) return;
		setQuery(selectedOption?.label ?? '');
		setIsFiltering(false);
		setIsOpen(true);
		resetActiveOption();
	};

	const closeDropdown = () => {
		setIsOpen(false);
		setIsFiltering(false);
		resetActiveOption();
	};

	const selectOption = (option: ComboboxOption) => {
		setSelectedValue(option.value);
		onChange?.(option.value);
		closeDropdown();
	};

	const clearSelection = () => {
		setSelectedValue('');
		onChange?.('');
		setQuery('');
		inputRef.current?.focus();
	};

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setQuery(e.target.value);
		setIsFiltering(true);
		setIsOpen(true);
		firstActiveOption();
	};

	const handleInputClick = () => {
		if (!isOpen) openDropdown();
	};

	const handleArrowDown = (e: KeyboardEvent<HTMLInputElement>) => {
		e.preventDefault();
		if (e.altKey) {
			if (!isOpen) openDropdown();
			return;
		}
		if (!isOpen) {
			openDropdown();
			firstActiveOption();
			return;
		}
		moveActiveOption(1);
	};

	const handleArrowUp = (e: KeyboardEvent<HTMLInputElement>) => {
		e.preventDefault();
		if (e.altKey) {
			if (isOpen) closeDropdown();
			return;
		}
		if (!isOpen) {
			openDropdown();
			lastActiveOption();
			return;
		}
		moveActiveOption(-1);
	};

	const handleEnter = (e: KeyboardEvent<HTMLInputElement>) => {
		if (!isOpen) return;
		const option = filteredOptions[activeIndex];
		if (!option) {
			closeDropdown();
			return;
		}
		e.preventDefault();
		selectOption(option);
	};

	const handleEscape = (e: KeyboardEvent<HTMLInputElement>) => {
		if (!isOpen) return;
		e.preventDefault();
		closeDropdown();
	};

	const handlePage = (
		e: KeyboardEvent<HTMLInputElement>,
		direction: 1 | -1
	) => {
		if (!isOpen || hasModifierKey(e)) return;
		e.preventDefault();
		moveActiveOptionWithinBounds(
			direction * readListboxPageSize(listboxRef.current, activeIndex)
		);
	};

	const getOptionState = (option: ListboxOptionData): ListboxOptionState => {
		const isSelected = option.value === selectedValue;
		return { isSelected, className: isSelected ? 'ms-font-medium' : undefined };
	};

	const handleOptionClick = useStableCallback(selectOption);

	const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'PageDown') return handlePage(e, 1);
		if (e.key === 'PageUp') return handlePage(e, -1);
		if (e.key === 'ArrowDown') return handleArrowDown(e);
		if (e.key === 'ArrowUp') return handleArrowUp(e);
		if (e.key === 'Enter') return handleEnter(e);
		if (e.key === 'Escape') return handleEscape(e);
	};

	const handleClearMouseDown = (e: MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
	};

	return (
		<Field
			fieldId={comboboxId}
			errorId={errorId}
			descriptionId={descriptionId}
			label={label}
			description={description}
			error={error}
			required={required}
			wrapperClassName={wrapperClassName}
			slotPrefix="combobox"
		>
			<div className="ms-relative">
				{!unstyled && (
					<span
						className="ms-icon-search ms-absolute ms-left-2.5 ms-top-1/2 -ms-translate-y-1/2 ms-w-4 ms-h-4 ms-text-ink-subtle ms-pointer-events-none"
						aria-hidden
						{...slotAttribute('combobox-search-icon')}
					/>
				)}
				<input
					ref={inputRef}
					id={comboboxId}
					role="combobox"
					type="text"
					autoComplete="off"
					disabled={disabled}
					placeholder={placeholder}
					value={displayValue}
					onChange={handleInputChange}
					onClick={handleInputClick}
					onBlur={closeDropdown}
					onKeyDown={handleKeyDown}
					aria-expanded={isOpen}
					aria-controls={listboxId}
					aria-autocomplete="list"
					aria-label={ariaLabel}
					aria-labelledby={resolveNodeLabelledBy(label, labelId, ariaLabel)}
					aria-activedescendant={activeOptionId}
					aria-invalid={!!error}
					aria-required={required || undefined}
					aria-describedby={joinIds(
						Boolean(description) && descriptionId,
						error && errorId
					)}
					className={clsx(
						'ms-w-full disabled:ms-opacity-disabled disabled:ms-cursor-not-allowed',
						!unstyled && [
							BASE_INPUT_STYLES,
							getRadiusClass(radius, 'control'),
							'ms-pl-9 ms-pr-8 ms-py-2 ms-text-sm',
							CONTROL_MIN_HEIGHT,
						],
						!unstyled && getFieldStateClasses(Boolean(error)),
						className
					)}
					{...slotAttribute('combobox-field')}
				/>
				{!unstyled && selectedOption && !disabled && (
					<button
						type="button"
						aria-label={clearLabel ?? labels.clearSelection}
						onMouseDown={handleClearMouseDown}
						onClick={clearSelection}
						className={clsx(
							"ms-absolute ms-right-2.5 ms-top-1/2 -ms-translate-y-1/2 ms-w-4 ms-h-4 ms-text-ink-subtle hover:ms-text-ink-muted before:ms-content-[''] before:ms-absolute before:-ms-inset-1",
							BUTTON_FOCUS_OUTLINE,
							BUTTON_COLOR_TOKENS.primary.focusOutline
						)}
						{...slotAttribute('combobox-clear')}
					>
						<span
							className="ms-icon-close ms-block ms-w-4 ms-h-4"
							aria-hidden
							{...slotAttribute('combobox-clear-icon')}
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
							className={clsx(
								'ms-absolute ms-top-full ms-pointer-events-auto ms-mt-1 ms-flex ms-flex-col',
								dropdownClassName ? 'ms-min-w-full' : 'ms-w-full',
								'ms-text-sm ms-shadow-floating',
								!unstyled && [
									'ms-border',
									'ms-scheme ms-font-base',
									FLOATING_BG,
									FLOATING_BORDER,
									getRadiusClass(radius, 'floating'),
								],
								dropdownClassName
							)}
							{...slotAttribute('combobox-dropdown')}
						>
							<ListboxOptions
								ref={listboxRef}
								slotPrefix="combobox"
								id={listboxId}
								options={filteredOptions}
								activeIndex={activeIndex}
								isWindowed={isWindowed}
								labelOverflow={optionLabelOverflow}
								initialVisibleIndex={selectedOptionIndex}
								noResultsText={noResultsText ?? labels.noResults}
								aria-labelledby={label && !ariaLabel ? labelId : undefined}
								aria-label={ariaLabel}
								getOptionState={getOptionState}
								renderOptionContent={renderOptionLabel}
								onOptionClick={handleOptionClick}
							/>
						</div>
					</div>
				)}
			</div>
		</Field>
	);
}
