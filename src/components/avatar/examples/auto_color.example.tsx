import { Avatar } from '#components/avatar/avatar';

const AUTO_COLOR_NAMES = [
	'Ada Lovelace',
	'Grace Hopper',
	'Alan Turing',
	'Margaret Hamilton',
	'Linus Torvalds',
	'Katherine Johnson',
	'Dennis Ritchie',
	'Barbara Liskov',
	'Hedy Lamarr',
	'Donald Knuth',
] as const;

export function AutoColorExample() {
	return (
		<div className="flex items-center gap-3">
			{AUTO_COLOR_NAMES.map((name) => (
				<Avatar key={name} name={name} color="auto" />
			))}
		</div>
	);
}
