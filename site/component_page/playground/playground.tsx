import { CodeBlock } from '#site/component_page/code_block.tsx';
import {
	buildRenderProps,
	listDisabledProps,
} from '#site/component_page/playground/build_render_props.ts';
import { buildSnippet } from '#site/component_page/playground/build_snippet.ts';
import { PlaygroundControlField } from '#site/component_page/playground/playground_control.tsx';
import {
	type PlaygroundValue,
	type PlaygroundValues,
	readDefaultValues,
} from '#site/component_page/playground/read_initial_values.ts';
import type { RegisteredDocs } from '#site/docs_format.ts';
import type { ComponentProp } from '#site/plugins/docs_data_types.ts';

type PlaygroundProps = {
	docs: RegisteredDocs;
	props: readonly ComponentProp[];
	values: PlaygroundValues;
	onValueChange: (name: string, value: PlaygroundValue) => void;
};

export function Playground({
	docs,
	props,
	values,
	onValueChange,
}: Readonly<PlaygroundProps>) {
	const defaults = readDefaultValues(props);
	const renderProps = buildRenderProps(docs.controls, values);
	const disabledProps = listDisabledProps(docs.controls, values);
	const snippet = buildSnippet({
		componentName: docs.name,
		values: renderProps,
		defaults,
	});

	return (
		<div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
			<div className="flex min-w-0 flex-col gap-3">
				<div className="site-preview flex min-h-48 items-center justify-center rounded-md border border-[var(--ms-color-border)] bg-[var(--ms-color-surface)] p-6">
					{docs.render(renderProps)}
				</div>
				<CodeBlock code={snippet} label="playground code" />
			</div>
			<fieldset className="m-0 flex min-w-0 flex-col items-start gap-3 border-0 p-0">
				<legend className="sr-only">Playground controls</legend>
				{docs.controls.map((control) => (
					<PlaygroundControlField
						key={control.prop}
						control={control}
						value={values[control.prop]}
						hasDefault={defaults[control.prop] !== undefined}
						isDisabled={disabledProps.has(control.prop)}
						onChange={(value) => onValueChange(control.prop, value)}
					/>
				))}
			</fieldset>
		</div>
	);
}
