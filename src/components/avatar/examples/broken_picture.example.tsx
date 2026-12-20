import { Avatar } from '#components/avatar/avatar';

export function BrokenPictureExample() {
	return (
		<Avatar
			name="Sonny Dev"
			src="https://example.com/missing-avatar.png"
			size="md"
		/>
	);
}
