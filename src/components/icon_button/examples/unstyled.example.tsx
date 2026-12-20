import { IconButton } from '#components/icon_button/icon_button';

export function UnstyledExample() {
	return (
		<IconButton
			unstyled
			icon="i-mdi-heart"
			aria-label="Like"
			className="p-2 text-fuchsia-600 hover:text-fuchsia-700"
		/>
	);
}
