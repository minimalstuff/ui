import { Input } from '#components/input/input';

export function CharacterCountExample() {
	return (
		<div className="w-80 max-w-full">
			<Input
				label="Username"
				placeholder="3–20 characters"
				showCharCount
				minLength={3}
				maxLength={20}
				defaultValue="ab"
			/>
		</div>
	);
}
