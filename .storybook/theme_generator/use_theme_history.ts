import { useCallback, useState } from 'react';

import type { StockValues } from '#storybook/theme_generator/build_stock_values.ts';
import {
	changeTheme,
	EMPTY_THEME,
	type ThemeDeclarations,
} from '#storybook/theme_generator/theme_declarations.ts';

const STOCK_PRESET_NAME = 'Stock';
const CUSTOM_PRESET_NAME = 'Custom';

type Snapshot = {
	readonly theme: ThemeDeclarations;
	readonly presetName: string;
};

type History = {
	readonly present: Snapshot;
	readonly past: readonly Snapshot[];
	readonly future: readonly Snapshot[];
	/** Set while one gesture (a slider drag) keeps editing the same token: its edits share one undo step. */
	readonly burstKey: string | null;
};

type UseThemeHistoryReturn = {
	theme: ThemeDeclarations;
	presetName: string;
	canUndo: boolean;
	canRedo: boolean;
	edit: (changes: Readonly<Record<string, string>>, burstKey?: string) => void;
	endBurst: () => void;
	replaceTheme: (theme: ThemeDeclarations, presetName?: string) => void;
	undo: () => void;
	redo: () => void;
	reset: () => void;
};

const INITIAL_HISTORY: History = {
	present: { theme: EMPTY_THEME, presetName: STOCK_PRESET_NAME },
	past: [],
	future: [],
	burstKey: null,
};

function push(history: History, present: Snapshot): History {
	return {
		present,
		past: [...history.past, history.present],
		future: [],
		burstKey: null,
	};
}

function undoHistory(history: History): History {
	const previous = history.past.at(-1);
	if (previous === undefined) return history;
	return {
		present: previous,
		past: history.past.slice(0, -1),
		future: [history.present, ...history.future],
		burstKey: null,
	};
}

function redoHistory(history: History): History {
	const [next, ...rest] = history.future;
	if (next === undefined) return history;
	return {
		present: next,
		past: [...history.past, history.present],
		future: rest,
		burstKey: null,
	};
}

/** The theme being edited with its undo and redo stack. */
export function useThemeHistory(stock: StockValues): UseThemeHistoryReturn {
	const [history, setHistory] = useState<History>(INITIAL_HISTORY);

	const edit = useCallback(
		(changes: Readonly<Record<string, string>>, burstKey?: string) => {
			setHistory((current) => {
				const present: Snapshot = {
					theme: changeTheme(current.present.theme, changes, stock),
					presetName: CUSTOM_PRESET_NAME,
				};
				const isSameBurst =
					burstKey !== undefined && current.burstKey === burstKey;
				if (isSameBurst) return { ...current, present };
				return { ...push(current, present), burstKey: burstKey ?? null };
			});
		},
		[stock]
	);

	const endBurst = useCallback(() => {
		setHistory((current) => ({ ...current, burstKey: null }));
	}, []);

	const replaceTheme = useCallback(
		(theme: ThemeDeclarations, presetName = CUSTOM_PRESET_NAME) => {
			setHistory((current) => push(current, { theme, presetName }));
		},
		[]
	);

	const undo = useCallback(() => setHistory(undoHistory), []);
	const redo = useCallback(() => setHistory(redoHistory), []);
	const reset = useCallback(
		() => replaceTheme(EMPTY_THEME, STOCK_PRESET_NAME),
		[replaceTheme]
	);

	return {
		theme: history.present.theme,
		presetName: history.present.presetName,
		canUndo: history.past.length > 0,
		canRedo: history.future.length > 0,
		edit,
		endBurst,
		replaceTheme,
		undo,
		redo,
		reset,
	};
}
