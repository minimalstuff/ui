import { Textarea } from '#components/textarea/textarea';

export function ErrorWithCharacterCountExample() {
	return (
		<div className="w-80 max-w-full">
			<Textarea
				label="Description"
				placeholder="10–500 characters"
				error="Description must be between 10 and 500 characters"
				showCharCount
				minLength={10}
				maxLength={500}
				defaultValue="Too short"
			/>
		</div>
	);
}
