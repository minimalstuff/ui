import { CharacterCount } from '#components/character_count/character_count';

export function UnstyledExample() {
	return (
		<div className="w-52 text-right">
			<CharacterCount
				current={25}
				max={20}
				unstyled
				className="rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-800"
			/>
		</div>
	);
}
