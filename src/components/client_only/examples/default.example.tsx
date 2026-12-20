import { ClientOnly } from '#components/client_only/client_only';

export function DefaultExample() {
	return (
		<ClientOnly>
			<div className="rounded-lg border p-4">
				This content is rendered only after the component has mounted on the
				client (avoids hydration mismatch for client-only APIs).
			</div>
		</ClientOnly>
	);
}
