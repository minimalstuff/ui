import { Alert } from '#components/alert/alert';
import type { AlertProps } from '#components/alert/alert';
import { ALERT_STATES } from '#components/alert/alert.states';
import { ALERT_BUTTON_COLORS } from '#components/alert/alert_styles';
import { DismissibleExample } from '#components/alert/examples/dismissible.example';
import { DynamicErrorExample } from '#components/alert/examples/dynamic_error.example';
import { LongTextExample } from '#components/alert/examples/long_text.example';
import { TonesExample } from '#components/alert/examples/tones.example';
import { UnstyledExample } from '#components/alert/examples/unstyled.example';
import { WithActionsExample } from '#components/alert/examples/with_actions.example';
import { Button } from '#components/button/button';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const DEFAULT_MESSAGE = 'Something happened that you should know about.';

/** The props of `Alert` the docs set, and the three states that add a title, actions or a close button. */
type AlertDocsProps = Pick<
	AlertProps,
	'tone' | 'radius' | 'unstyled' | 'role' | 'icon' | 'title' | 'children'
> & {
	hasTitle?: boolean;
	hasActions?: boolean;
	isDismissible?: boolean;
};

export const alertDocs = defineComponentDocs<AlertDocsProps>({
	name: 'Alert',
	section: 'Display',
	summary:
		'A boxed message with a tone, an optional title, actions and a close button. Give it `role="alert"` when it appears in answer to an action, so it is announced.',
	nativeElement: 'div',
	render: ({
		hasTitle,
		hasActions,
		isDismissible,
		tone = 'info',
		children,
		...props
	}) => (
		<div className="w-96 max-w-full">
			<Alert
				{...props}
				tone={tone}
				title={hasTitle ? 'Heads up' : props.title}
				onDismiss={isDismissible ? () => undefined : undefined}
				actions={
					hasActions ? (
						<>
							<Button size="sm" color={ALERT_BUTTON_COLORS[tone]}>
								Confirm
							</Button>
							<Button
								size="sm"
								variant="outline"
								color={ALERT_BUTTON_COLORS[tone]}
							>
								Cancel
							</Button>
						</>
					) : undefined
				}
			>
				{children ?? DEFAULT_MESSAGE}
			</Alert>
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'title', initial: 'Heads up' },
		{ kind: 'text', prop: 'children', initial: DEFAULT_MESSAGE },
		{
			kind: 'choice',
			prop: 'tone',
			options: ['info', 'success', 'warning', 'danger'],
		},
		{ kind: 'choice', prop: 'role', options: ['alert', 'note'] },
		{ kind: 'text', prop: 'icon' },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'hasActions' },
		{ kind: 'toggle', prop: 'isDismissible' },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: ALERT_STATES,
	contrastPairs: ['tone-ink', 'focus'],
	examples: [
		{
			name: 'Tones',
			description: 'The four tones, each with its title.',
			component: TonesExample,
			source: EXAMPLE_SOURCES['./examples/tones.example.tsx'],
		},
		{
			name: 'With actions',
			description: 'Buttons of the tone sit under the text.',
			component: WithActionsExample,
			source: EXAMPLE_SOURCES['./examples/with_actions.example.tsx'],
		},
		{
			name: 'Dynamic error',
			description:
				'An alert that appears in answer to an action carries `role="alert"`, so it is announced.',
			component: DynamicErrorExample,
			source: EXAMPLE_SOURCES['./examples/dynamic_error.example.tsx'],
		},
		{
			name: 'Dismissible',
			description:
				'Dismissing moves focus to a sensible element, here the heading above.',
			component: DismissibleExample,
			source: EXAMPLE_SOURCES['./examples/dismissible.example.tsx'],
		},
		{
			name: 'Long text',
			description:
				'A long message wraps inside the alert while the icon and the close button stay aligned at the top.',
			component: LongTextExample,
			source: EXAMPLE_SOURCES['./examples/long_text.example.tsx'],
		},
		{
			name: 'Unstyled',
			description: 'The close button stays reachable once the skin is gone.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
