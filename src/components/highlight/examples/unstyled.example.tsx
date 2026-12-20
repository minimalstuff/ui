import { Highlight } from '#components/highlight/highlight';

export function UnstyledExample() {
	return (
		<p>
			<Highlight
				unstyled
				markClassName="bg-pink-200 px-0.5 font-semibold text-pink-900"
				text="The quick brown fox jumps over the lazy dog"
				ranges={[4, 9, 16, 19]}
			/>
		</p>
	);
}
