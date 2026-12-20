import { ClientOnly } from '#components/client_only/client_only';

export function WithFallbackExample() {
	return (
		<ClientOnly fallback={<div className="p-4">Loading…</div>}>
			<div className="p-4">
				Client-only content (window width: {window.innerWidth}).
			</div>
		</ClientOnly>
	);
}
