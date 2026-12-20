import { Spinner } from '#components/spinner/spinner';

export function DecorativeExample() {
	return (
		<span className="flex items-center gap-2">
			<Spinner decorative shape="ring" size="xs" />
			Starting
		</span>
	);
}
