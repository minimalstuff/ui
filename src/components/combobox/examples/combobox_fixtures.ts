import type { ComboboxOption } from '#components/combobox/combobox';

export const FRUIT_OPTIONS: readonly ComboboxOption[] = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'orange', label: 'Orange' },
];

export const LONG_LIST_OPTION_COUNT = 30;

export const LONG_LIST_OPTIONS: readonly ComboboxOption[] = Array.from(
	{ length: LONG_LIST_OPTION_COUNT },
	(_, index) => ({
		value: `option-${index}`,
		label: `Option ${index + 1}`,
	})
);

export const THOUSANDS_OPTION_COUNT = 3000;

const LONG_LABEL_INTERVAL = 50;
const LONG_LABEL_OFFSET = 25;

function getThousandsLabel(position: number): string {
	return position % LONG_LABEL_INTERVAL === LONG_LABEL_OFFSET
		? `Saint-Martin-de-Bienfaite-la-Cressonnière ${position}`
		: `City ${position}`;
}

export const THOUSANDS_OPTIONS: readonly ComboboxOption[] = Array.from(
	{ length: THOUSANDS_OPTION_COUNT },
	(_, index) => ({
		value: `city-${index + 1}`,
		label: getThousandsLabel(index + 1),
	})
);

const LONG_OPTION_LABEL = 'Saint-Martin-de-Bienfaite-la-Cressonnière';

export const OVERFLOW_OPTIONS: readonly ComboboxOption[] = [
	{ value: 'first', label: `${LONG_OPTION_LABEL} one` },
	{ value: 'second', label: `${LONG_OPTION_LABEL} two` },
	{ value: 'short', label: 'Court' },
];

export const DRINK_OPTIONS: readonly ComboboxOption[] = [
	{ value: 'cafe', label: 'Café' },
	{ value: 'the', label: 'Thé' },
	{ value: 'chocolat', label: 'Chocolat chaud' },
];

function removeAccents(text: string): string {
	return text.normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

export function matchesIgnoringAccents(
	option: Readonly<ComboboxOption>,
	query: string
): boolean {
	return removeAccents(option.label)
		.toLowerCase()
		.includes(removeAccents(query).toLowerCase());
}
