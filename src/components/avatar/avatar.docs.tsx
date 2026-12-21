import { Avatar } from '#components/avatar/avatar';
import type { AvatarDefaults, AvatarProps } from '#components/avatar/avatar';
import { AVATAR_STATES } from '#components/avatar/avatar.states';
import { AutoColorExample } from '#components/avatar/examples/auto_color.example';
import { BrokenPictureExample } from '#components/avatar/examples/broken_picture.example';
import { NextToNameExample } from '#components/avatar/examples/next_to_name.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const STATE_NAME = 'Ada Lovelace';
const STATE_PICTURE_SOURCE =
	'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="%2394a3b8"/></svg>';

/** The props of `Avatar` the docs set: its look, its name and its picture. */
type AvatarDocsProps = AvatarDefaults &
	Partial<Pick<AvatarProps, 'decorative' | 'name' | 'src'>> & {
		/** A state of the manifest: it draws a picture. */
		hasImage?: boolean;
	};

export const avatarDocs = defineComponentDocs<AvatarDocsProps>({
	name: 'Avatar',
	section: 'Display',
	summary:
		'A round avatar that shows a picture, or the initial of a name when there is none or it fails to load. `decorative` hides it from screen readers next to the written name.',
	nativeElement: 'span',
	render: ({ hasImage, ...props }) => (
		<Avatar
			{...props}
			name={props.name ?? STATE_NAME}
			src={hasImage ? STATE_PICTURE_SOURCE : props.src}
		/>
	),
	controls: [
		{ kind: 'text', prop: 'name', initial: 'Sonny Dev' },
		{ kind: 'text', prop: 'src' },
		{ kind: 'choice', prop: 'size', options: ['xs', 'sm', 'md', 'lg'] },
		{
			kind: 'choice',
			prop: 'color',
			options: [
				'primary',
				'neutral',
				'danger',
				'success',
				'warning',
				'info',
				'auto',
			],
		},
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'decorative' },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: AVATAR_STATES,
	contrastPairs: ['on-tone', 'on-fixed'],
	examples: [
		{
			name: 'Next to the name',
			description:
				'The name is written beside the avatar: `decorative` keeps the screen reader from reading it twice.',
			component: NextToNameExample,
			source: EXAMPLE_SOURCES['./examples/next_to_name.example.tsx'],
		},
		{
			name: 'Automatic colour',
			description:
				'`color="auto"` picks one of six colours from the name: the same name always gets the same one.',
			component: AutoColorExample,
			source: EXAMPLE_SOURCES['./examples/auto_color.example.tsx'],
		},
		{
			name: 'Broken picture',
			description: 'A picture that fails to load falls back to the initial.',
			component: BrokenPictureExample,
			source: EXAMPLE_SOURCES['./examples/broken_picture.example.tsx'],
		},
	],
});
