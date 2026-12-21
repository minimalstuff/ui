import type { MultiComboboxOption } from '#components/multi_combobox/multi_combobox';

export const FRUIT_OPTIONS: readonly MultiComboboxOption[] = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'orange', label: 'Orange' },
	{ value: 'grape', label: 'Grape' },
	{ value: 'mango', label: 'Mango' },
];

export const SORT_OPTIONS: readonly MultiComboboxOption[] = [
	{ value: 'name', label: 'Name' },
	{ value: 'name_desc', label: 'Name (desc)' },
	{ value: 'date', label: 'Date' },
	{ value: 'date_desc', label: 'Date (desc)' },
	{ value: 'price', label: 'Price' },
	{ value: 'price_desc', label: 'Price (desc)' },
];

function findOppositeSortOption(optionValue: string): string {
	return optionValue.endsWith('_desc')
		? optionValue.replace('_desc', '')
		: `${optionValue}_desc`;
}

export function isSortOptionDisabled(
	optionValue: string,
	selectedValues: readonly string[]
): boolean {
	return selectedValues.includes(findOppositeSortOption(optionValue));
}

export const PAGE_NAVIGATION_OPTION_COUNT = 30;

export const PAGE_NAVIGATION_OPTIONS: readonly MultiComboboxOption[] =
	Array.from({ length: PAGE_NAVIGATION_OPTION_COUNT }, (_, index) => ({
		value: `option-${index}`,
		label: `Option ${index + 1}`,
	}));

export const THOUSANDS_OPTION_COUNT = 3000;

const LONG_LABEL_INTERVAL = 50;
const LONG_LABEL_OFFSET = 25;

function getThousandsLabel(position: number): string {
	return position % LONG_LABEL_INTERVAL === LONG_LABEL_OFFSET
		? `Saint-Martin-de-Bienfaite-la-Cressonnière ${position}`
		: `City ${position}`;
}

export const THOUSANDS_OPTIONS: readonly MultiComboboxOption[] = Array.from(
	{ length: THOUSANDS_OPTION_COUNT },
	(_, index) => ({
		value: `city-${index + 1}`,
		label: getThousandsLabel(index + 1),
	})
);

const LONG_OPTION_LABEL = 'Saint-Martin-de-Bienfaite-la-Cressonnière';

export const OVERFLOW_OPTIONS: readonly MultiComboboxOption[] = [
	{ value: 'first', label: `${LONG_OPTION_LABEL} one` },
	{ value: 'second', label: `${LONG_OPTION_LABEL} two` },
	{ value: 'short', label: 'Court' },
];

export const DRINK_OPTIONS: readonly MultiComboboxOption[] = [
	{ value: 'cafe', label: 'Café' },
	{ value: 'the', label: 'Thé' },
	{ value: 'chocolat', label: 'Chocolat chaud' },
];

function removeAccents(text: string): string {
	return text.normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

export function matchesIgnoringAccents(
	option: Readonly<MultiComboboxOption>,
	query: string
): boolean {
	return removeAccents(option.label)
		.toLowerCase()
		.includes(removeAccents(query).toLowerCase());
}
