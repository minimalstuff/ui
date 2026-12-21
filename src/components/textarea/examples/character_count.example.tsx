import { Textarea } from '#components/textarea/textarea';

export function CharacterCountExample() {
	return (
		<div className="w-80 max-w-full">
			<Textarea
				label="Bio"
				placeholder="Max 500 characters"
				showCharCount
				maxLength={500}
				defaultValue="Hello"
			/>
		</div>
	);
}
