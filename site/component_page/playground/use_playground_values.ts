import { useState } from 'react';

import {
	type PlaygroundValue,
	type PlaygroundValues,
	readDefaultValues,
	readInitialValues,
} from '#site/component_page/playground/read_initial_values.ts';
import type { RegisteredDocs } from '#site/docs_format.ts';
import type { ComponentProp } from '#site/plugins/docs_data_types.ts';

type UsePlaygroundValuesReturn = {
	values: PlaygroundValues;
	setValue: (name: string, value: PlaygroundValue) => void;
};

/** What the controls hold, kept while the reader visits the other tabs. */
export function usePlaygroundValues(
	docs: RegisteredDocs,
	props: readonly ComponentProp[]
): UsePlaygroundValuesReturn {
	const [values, setValues] = useState(() =>
		readInitialValues(docs.controls, readDefaultValues(props))
	);
	const setValue = (name: string, value: PlaygroundValue) =>
		setValues((current) => ({ ...current, [name]: value }));

	return { values, setValue };
}
