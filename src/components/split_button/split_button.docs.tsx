import { MenuItem } from '#components/menu_item/menu_item';
import { MenuWithSeparatorExample } from '#components/split_button/examples/menu_with_separator.example';
import { SplitButton } from '#components/split_button/split_button';
import type {
	SplitButtonDefaults,
	SplitButtonProps,
} from '#components/split_button/split_button';
import { SPLIT_BUTTON_STATES } from '#components/split_button/split_button.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const doNothing = () => undefined;

/** The props of `SplitButton` the docs set: all but the group labelling, the click handler and the menu, which the page supplies. */
type SplitButtonDocsProps = SplitButtonDefaults &
	Partial<
		Pick<
			SplitButtonProps,
			'disabled' | 'loading' | 'menuIcon' | 'menuLabel' | 'startIcon'
		>
	> & {
		children?: SplitButtonProps['children'];
		/** A state of the manifest: the menu is opened once the page is up. */
		isMenuOpen?: boolean;
	};

export const splitButtonDocs = defineComponentDocs<SplitButtonDocsProps>({
	name: 'SplitButton',
	section: 'Actions',
	summary:
		'A primary action joined to a chevron that opens a `Menu` of its variants. Both halves share the look and the inner corners are square; the menu stays closed while the button is loading or disabled.',
	nativeElement: 'button',
	render: ({ isMenuOpen: _isMenuOpen, ...props }) => (
		<SplitButton
			menuLabel="More save options"
			aria-label="Save"
			menu={
				<>
					<MenuItem onClick={doNothing}>Save as draft</MenuItem>
					<MenuItem onClick={doNothing}>Save and close</MenuItem>
				</>
			}
			{...props}
		>
			{props.children ?? 'Save'}
		</SplitButton>
	),
	controls: [
		{ kind: 'text', prop: 'children', initial: 'Save' },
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
		{ kind: 'choice', prop: 'menuAlign', options: ['start', 'center', 'end'] },
		{ kind: 'text', prop: 'menuLabel', initial: 'More save options' },
		{ kind: 'text', prop: 'menuIcon' },
		{ kind: 'text', prop: 'startIcon', initial: 'i-mdi-content-save-outline' },
		{ kind: 'toggle', prop: 'loading' },
		{ kind: 'toggle', prop: 'disabled' },
		{
			kind: 'toggle',
			prop: 'unstyled',
			disables: ['variant', 'color', 'radius'],
		},
	],
	matrix: { rows: 'variant', columns: 'color' },
	states: SPLIT_BUTTON_STATES,
	contrastPairs: ['on-tone', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Menu with a separator',
			description:
				'A `MenuSeparator` sets the settings entry apart from the variants of the action.',
			component: MenuWithSeparatorExample,
			source: EXAMPLE_SOURCES['./examples/menu_with_separator.example.tsx'],
		},
	],
});
