import { type ReactNode, useContext, useMemo, useState } from 'react';

import { areComponentDefaultsEqual } from '#components/ui_provider/are_component_defaults_equal';
import { ComponentDefaultsContext } from '#components/ui_provider/component_defaults_context';
import { mergeComponentDefaults } from '#components/ui_provider/merge_component_defaults';
import { type UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';
import {
	type UILabels,
	UILabelsContext,
} from '#components/ui_provider/ui_labels';
import {
	AnnounceFieldErrorsContext,
	useAnnounceFieldErrors,
} from '#components/ui_provider/use_announce_field_errors';

export type { UIComponentDefaults, UILabels };

export interface UIProviderProps {
	/** Overrides the default labels. Nested providers merge over their parent. */
	labels?: Partial<UILabels>;
	/**
	 * Whether field errors are announced as they appear (`role="alert"`).
	 * Defaults to `true`; nested providers inherit the parent value unless set.
	 * Set it to `false` when the app announces errors itself (an error summary
	 * or focus on the first invalid field): it avoids several alerts firing at
	 * once on submit, and lets WebKitGTK re-read the error on focus, since it
	 * leaves `role="alert"` content out of the computed description. The error
	 * stays linked by `aria-describedby` either way.
	 */
	announceFieldErrors?: boolean;
	/**
	 * Default props per component, keyed by the exported component name:
	 * `{ Button: { size: 'sm' }, Tabs: { tabListClassName: 'scrollable' } }`.
	 * Precedence: a defined instance prop, then this provider, then the parent
	 * providers, then the default of the component. Class props (`className`,
	 * `*ClassName`) are concatenated in that order; every other prop is
	 * replaced, and `undefined` never wins. Nested providers merge per
	 * component. Components the library renders inside another one (the close
	 * button of a `Modal`...) ignore the defaults of their own type and follow
	 * the ones of their parent.
	 *
	 * An object written inline in the JSX is fine: it is compared two levels
	 * deep, so only a change of content re-renders the components below. Do not
	 * mutate it after passing it.
	 */
	components?: UIComponentDefaults;
	children: ReactNode;
}

function omitUndefinedLabels(
	labels: Partial<UILabels> = {}
): Partial<UILabels> {
	return Object.fromEntries(
		Object.entries(labels).filter(([, label]) => label !== undefined)
	);
}

/**
 * Provides default user-facing labels (close, confirm, no results...) to every
 * component below it. Precedence: explicit prop > provider > English default.
 *
 * `Modal` and `ConfirmModal` render where `<ModalProvider />` is mounted, so
 * mount `ModalProvider` inside `UIProvider` for them to receive the labels.
 */
export function UIProvider({
	labels,
	announceFieldErrors,
	components,
	children,
}: Readonly<UIProviderProps>) {
	const parentLabels = useContext(UILabelsContext);
	const parentAnnounceFieldErrors = useAnnounceFieldErrors();
	const parentComponentDefaults = useContext(ComponentDefaultsContext);
	const [stableComponents, setStableComponents] = useState(components);
	if (!areComponentDefaultsEqual(stableComponents, components)) {
		setStableComponents(components);
	}

	const mergedLabels = useMemo<UILabels>(
		() => ({ ...parentLabels, ...omitUndefinedLabels(labels) }),
		[parentLabels, labels]
	);

	const mergedComponentDefaults = useMemo(
		() =>
			stableComponents === undefined
				? parentComponentDefaults
				: mergeComponentDefaults(parentComponentDefaults, stableComponents),
		[parentComponentDefaults, stableComponents]
	);

	return (
		<UILabelsContext.Provider value={mergedLabels}>
			<AnnounceFieldErrorsContext.Provider
				value={announceFieldErrors ?? parentAnnounceFieldErrors}
			>
				<ComponentDefaultsContext.Provider value={mergedComponentDefaults}>
					{children}
				</ComponentDefaultsContext.Provider>
			</AnnounceFieldErrorsContext.Provider>
		</UILabelsContext.Provider>
	);
}
