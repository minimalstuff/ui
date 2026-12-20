import { Button } from '#components/button/button';
import { UIProvider } from '#components/ui_provider/ui_provider';

export function ProviderExample() {
	return (
		<UIProvider components={{ Button: { size: 'sm', variant: 'subtle' } }}>
			<div className="flex flex-wrap items-center gap-2">
				<Button>Takes both defaults</Button>
				<Button variant="solid">Keeps its own variant</Button>
			</div>
		</UIProvider>
	);
}
