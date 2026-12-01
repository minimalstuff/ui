import { useContext } from 'react';

import { ComponentDefaultsContext } from '#components/ui_provider/component_defaults_context';
import { mergeDefaultProps } from '#components/ui_provider/merge_default_props';
import { type UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';

/**
 * The props of a component with the `UIProvider` defaults of its type applied.
 * Precedence: a defined instance prop, then the nearest provider, then the
 * parent providers, then the default of the component itself (applied by the
 * caller when it destructures). Class props (`className`, `*ClassName`)
 * concatenate in that order; `undefined` never overrides a default.
 *
 * One `useContext` per call. When no provider configures `componentName`, the
 * very same `props` object is returned and nothing is allocated.
 *
 * Only call it from the public component. A component the library renders
 * inside another one (the close button of `Modal`, the buttons of
 * `ConfirmModal`...) uses the `*Base` variant instead, which has no hook, so
 * the defaults of its own type never leak into it.
 */
export function useComponentDefaults<TProps extends object>(
	componentName: keyof UIComponentDefaults,
	props: Readonly<TProps>
): TProps {
	const providerDefaults = useContext(ComponentDefaultsContext)[componentName];

	if (providerDefaults === undefined) return props;
	return mergeDefaultProps(providerDefaults, props);
}
