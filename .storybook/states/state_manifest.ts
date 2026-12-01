import type { ForcedState } from '#node-scripts/style_snapshot_types.ts';

export type ComponentState<TProps> = {
	/** Unique in its manifest: the state story labels each rendering with it. */
	readonly name: string;
	readonly props: Readonly<TProps>;
};

/**
 * What a component looks like in each of its states (spec 9.5). The state
 * story renders every entry of `states`, and the style check looks at the
 * story once per pseudo-class of `pseudoStates`, forced on every element.
 */
export type StateManifest<TProps> = {
	/** The exported name of the component. */
	readonly component: string;
	/** The pseudo-classes that change how the component looks: `hover`, `focus-visible`... */
	readonly pseudoStates: readonly ForcedState[];
	readonly states: readonly ComponentState<TProps>[];
};
