import { Input } from '#components/input/input';

export function ErrorWithCharacterCountExample() {
	return (
		<div className="w-80 max-w-full">
			<Input
				label="Username"
				placeholder="3–20 characters"
				error="Username must be between 3 and 20 characters"
				showCharCount
				minLength={3}
				maxLength={20}
				defaultValue="ab"
			/>
		</div>
	);
}
