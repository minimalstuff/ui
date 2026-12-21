import type { ComponentType, ReactNode } from 'react';

import type { StateManifest } from '#storybook/states/state_manifest.ts';
import type { ContrastPairType } from '#storybook/themes/measure_theme_contrast.ts';

export const DOCS_SECTIONS = [
	'Actions',
	'Forms',
	'Display',
	'Overlays',
] as const;

export type DocsSection = (typeof DOCS_SECTIONS)[number];

type AllKeys<TProps> = TProps extends unknown ? keyof TProps & string : never;

type PropValue<TProps, TKey> = TProps extends unknown
	? TKey extends keyof TProps
		? NonNullable<TProps[TKey]>
		: never
	: never;

export type ChoiceControl<TKey = string, TValue = string> = {
	readonly kind: 'choice';
	readonly prop: TKey;
	readonly options: readonly TValue[];
};

type ToggleControl<TKey = string, TOtherKey = string> = {
	readonly kind: 'toggle';
	readonly prop: TKey;
	/** Props the component does not accept while this one is on. */
	readonly disables?: readonly TOtherKey[];
};

type TextControl<TKey = string> = {
	readonly kind: 'text';
	readonly prop: TKey;
	readonly initial?: string;
};

export type AnyControl = ChoiceControl | ToggleControl | TextControl;

type ControlFor<TProps, TKey, TOtherKey> = [PropValue<TProps, TKey>] extends [
	boolean,
]
	? ToggleControl<TKey, TOtherKey>
	: [PropValue<TProps, TKey>] extends [string]
		? ChoiceControl<TKey, PropValue<TProps, TKey>> | TextControl<TKey>
		: string extends PropValue<TProps, TKey>
			? TextControl<TKey>
			: never;

/** A playground control, typed against the props of the component. */
type PlaygroundControl<TProps> = {
	[TKey in AllKeys<TProps>]: ControlFor<TProps, TKey, AllKeys<TProps>>;
}[AllKeys<TProps>];

/** A named use of the component the playground does not show. */
export type ComponentExample = {
	readonly name: string;
	readonly description: string;
	readonly component: ComponentType;
	/** The raw source of the file of `component`. */
	readonly source: string;
};

type VariantMatrix<TKey = string> = {
	readonly rows: TKey;
	readonly columns: TKey;
};

export type ComponentDocs<TProps extends Record<string, unknown>> = {
	/** The exported name of the component. */
	readonly name: string;
	readonly section: DocsSection;
	readonly summary: string;
	/** The element whose other attributes the component accepts. */
	readonly nativeElement?: string;
	readonly render: (props: Readonly<TProps>) => ReactNode;
	readonly controls: readonly PlaygroundControl<TProps>[];
	readonly matrix?: VariantMatrix<AllKeys<TProps>>;
	readonly states: StateManifest<TProps>;
	/** The minimum width of a cell of the States tab, as a CSS length. A specimen wider than the default 10rem sets it. */
	readonly stateMinWidth?: string;
	/** The colour pairs of a theme the component draws with. */
	readonly contrastPairs: readonly ContrastPairType[];
	readonly examples: readonly ComponentExample[];
};

type PropValues = Readonly<Record<string, unknown>>;

/** The docs of any component, as the registry holds them. */
export type RegisteredDocs = Omit<
	ComponentDocs<Record<string, unknown>>,
	'controls'
> & { readonly controls: readonly AnyControl[] };

/**
 * Types the docs of a component against its props. The registry drops the
 * type: the only values it renders with come from the controls and the state
 * manifest, both checked against `TProps` here.
 */
export function defineComponentDocs<TProps extends Record<string, unknown>>(
	docs: Readonly<ComponentDocs<TProps>>
): RegisteredDocs {
	return {
		...docs,
		controls: docs.controls,
		render: (values: PropValues) => docs.render(values as TProps),
	};
}
