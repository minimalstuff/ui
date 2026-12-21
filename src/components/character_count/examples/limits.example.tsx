import { CharacterCount } from '#components/character_count/character_count';

export function LimitsExample() {
	return (
		<div className="flex w-52 flex-col gap-2 text-right">
			<CharacterCount current={3} min={3} max={20} showMin showMax />
			<CharacterCount current={20} min={3} max={20} showMin showMax />
			<CharacterCount current={25} min={3} max={20} showMin showMax />
			<CharacterCount current={1} min={5} />
		</div>
	);
}
