import { createContext } from 'react';

import { type UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';

const NO_COMPONENT_DEFAULTS: UIComponentDefaults = {};

/**
 * The per-component defaults of the nearest `UIProvider`, already merged with
 * its parents. The default value is shared and empty, so a component outside
 * any provider reads it without allocating.
 */
export const ComponentDefaultsContext =
	/* @__PURE__ */ createContext<UIComponentDefaults>(NO_COMPONENT_DEFAULTS);
