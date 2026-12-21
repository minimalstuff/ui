import { UnstyledExample } from '#components/switch/examples/unstyled.example';
import { Switch } from '#components/switch/switch';
import type { SwitchDefaults, SwitchProps } from '#components/switch/switch';
import { SWITCH_STATES } from '#components/switch/switch.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const DEFAULT_LABEL = 'Notifications';

/** The props of `Switch` the docs set, with a label of its own unless a state says it has none. */
type SwitchDocsProps = SwitchDefaults &
	Partial<
		Pick<
			SwitchProps,
			| 'label'
			| 'description'
			| 'error'
			| 'disabled'
			| 'required'
			| 'defaultChecked'
			| 'aria-label'
		>
	> & {
		/** A state of the manifest: it draws no label, the input is named by `aria-label`. */
		isLabelled?: boolean;
	};

export const switchDocs = defineComponentDocs<SwitchDocsProps>({
	name: 'Switch',
	section: 'Forms',
	summary:
		'A native checkbox with the `switch` role, drawn as a track and a thumb. Use it for a setting that applies at once; use a `Checkbox` for a choice that is submitted later.',
	nativeElement: 'input',
	render: ({ isLabelled = true, label, ...props }) => (
		<div className="w-80 max-w-full">
			<Switch
				{...props}
				label={isLabelled ? (label ?? DEFAULT_LABEL) : undefined}
			/>
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'label', initial: DEFAULT_LABEL },
		{ kind: 'text', prop: 'description' },
		{ kind: 'text', prop: 'error' },
		{ kind: 'toggle', prop: 'disabled' },
		{ kind: 'toggle', prop: 'fullWidth' },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: SWITCH_STATES,
	contrastPairs: ['ink', 'selected', 'on-selected', 'focus'],
	examples: [
		{
			name: 'Unstyled',
			description:
				'Only the layout classes stay: `className` reaches the track, and your classes draw its colour.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
