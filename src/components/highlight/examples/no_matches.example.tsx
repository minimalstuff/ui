import { Highlight } from '#components/highlight/highlight';

export function NoMatchesExample() {
	return (
		<p>
			<Highlight
				text="The quick brown fox jumps over the lazy dog"
				ranges={[]}
			/>
		</p>
	);
}
