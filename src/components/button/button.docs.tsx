import { Button } from '#components/button/button';
import type { ButtonProps } from '#components/button/button';
import { BUTTON_STATES } from '#components/button/button.states';
import type { ButtonDefaults } from '#components/button/button_defaults';
import { DisabledReasonExample } from '#components/button/examples/disabled_reason.example';
import { FormSubmitExample } from '#components/button/examples/form_submit.example';
import { HierarchyExample } from '#components/button/examples/hierarchy.example';
import { IconsExample } from '#components/button/examples/icons.example';
import { LinkExample } from '#components/button/examples/link.example';
import { ProviderExample } from '#components/button/examples/provider.example';
import { ToggleGroupExample } from '#components/button/examples/toggle_group.example';
import { TouchTargetsExample } from '#components/button/examples/touch_targets.example';
import { UnstyledExample } from '#components/button/examples/unstyled.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

/** The props of `Button` the docs set: all but the native attributes, and a label of their own when none is given. */
type ButtonDocsProps = ButtonDefaults &
	Pick<
		ButtonProps,
		| 'disabled'
		| 'disabledReason'
		| 'endIcon'
		| 'loading'
		| 'pressed'
		| 'startIcon'
	> & { children?: ButtonProps['children'] };

export const buttonDocs = defineComponentDocs<ButtonDocsProps>({
	name: 'Button',
	section: 'Actions',
	summary:
		'A native button with four variants and six colour intents. Loading keeps the focus, `pressed` turns it into a toggle, and `unstyled` hands you the element bare.',
	nativeElement: 'button',
	render: (props) => <Button {...props}>{props.children ?? 'Button'}</Button>,
	controls: [
		{ kind: 'text', prop: 'children', initial: 'Save changes' },
		{
			kind: 'choice',
			prop: 'variant',
			options: ['solid', 'outline', 'ghost', 'subtle'],
		},
		{
			kind: 'choice',
			prop: 'color',
			options: ['primary', 'neutral', 'danger', 'success', 'warning', 'info'],
		},
		{ kind: 'choice', prop: 'size', options: ['xs', 'sm', 'md', 'lg'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'text', prop: 'startIcon' },
		{ kind: 'text', prop: 'endIcon' },
		{ kind: 'toggle', prop: 'loading' },
		{ kind: 'toggle', prop: 'disabled' },
		{ kind: 'text', prop: 'disabledReason' },
		{ kind: 'toggle', prop: 'pressed' },
		{ kind: 'toggle', prop: 'fullWidth' },
		{
			kind: 'toggle',
			prop: 'unstyled',
			disables: ['variant', 'color', 'radius'],
		},
	],
	matrix: { rows: 'variant', columns: 'color' },
	states: BUTTON_STATES,
	contrastPairs: ['on-tone', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Hierarchy',
			description:
				'One solid action per view, `subtle` for Cancel, `ghost` for repeated row actions.',
			component: HierarchyExample,
			source: EXAMPLE_SOURCES['./examples/hierarchy.example.tsx'],
		},
		{
			name: 'Icons',
			description: 'Icon classes before or after the label.',
			component: IconsExample,
			source: EXAMPLE_SOURCES['./examples/icons.example.tsx'],
		},
		{
			name: 'Toggle group',
			description:
				'`pressed` sets `aria-pressed`; `outline` keeps the unpressed buttons visible.',
			component: ToggleGroupExample,
			source: EXAMPLE_SOURCES['./examples/toggle_group.example.tsx'],
		},
		{
			name: 'Form submit',
			description:
				'`loading` blocks a second submit while the button keeps the focus.',
			component: FormSubmitExample,
			source: EXAMPLE_SOURCES['./examples/form_submit.example.tsx'],
		},
		{
			name: 'Disabled with a reason',
			description:
				'The button stays focusable and says why it cannot be used yet.',
			component: DisabledReasonExample,
			source: EXAMPLE_SOURCES['./examples/disabled_reason.example.tsx'],
		},
		{
			name: 'Link drawn as a button',
			description:
				'Navigation stays a link: `buttonClassName` gives it the look.',
			component: LinkExample,
			source: EXAMPLE_SOURCES['./examples/link.example.tsx'],
		},
		{
			name: 'Provider defaults',
			description:
				'`UIProvider` sets the look of every button below it; an instance prop wins.',
			component: ProviderExample,
			source: EXAMPLE_SOURCES['./examples/provider.example.tsx'],
		},
		{
			name: 'Touch targets',
			description:
				'Set `--ms-control-min-height` on `:root` (under `pointer: coarse`) or on a container, and every styled control inside grows to at least that height. 2.75rem reaches the 44 px of WCAG 2.5.5.',
			component: TouchTargetsExample,
			source: EXAMPLE_SOURCES['./examples/touch_targets.example.tsx'],
		},
		{
			name: 'Unstyled',
			description: 'The bare element, drawn by the classes of your app.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
