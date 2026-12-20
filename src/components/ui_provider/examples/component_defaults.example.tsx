import { Button } from '#components/button/button';
import { Card } from '#components/card/card';
import { Input } from '#components/input/input';
import { Tabs } from '#components/tabs/tabs';
import {
	UIProvider,
	type UIComponentDefaults,
} from '#components/ui_provider/ui_provider';

const COMPONENT_DEFAULTS = {
	Button: { variant: 'outline', color: 'neutral', size: 'sm' },
	Card: { padding: 'sm', radius: 'lg', headerClassName: 'ms-opacity-80' },
	Tabs: { variant: 'segmented', size: 'sm' },
	Input: { radius: 'full' },
} as const satisfies UIComponentDefaults;

export function ComponentDefaultsExample() {
	return (
		<UIProvider components={COMPONENT_DEFAULTS}>
			<div className="flex w-96 flex-col gap-4">
				<Card
					title="Defaults from the provider"
					headingLevel={4}
					description="Card, Button, Tabs and Input read components."
				>
					<div className="flex flex-col gap-4">
						<Input label="Name" placeholder="Rounded by the provider" />
						<Tabs
							aria-label="Sections"
							items={[
								{ title: 'One', content: 'First panel' },
								{ title: 'Two', content: 'Second panel' },
							]}
						/>
						<div className="flex gap-2">
							<Button>Provider look</Button>
							<Button variant="solid" color="primary" size="md">
								Instance look
							</Button>
						</div>
					</div>
				</Card>
			</div>
		</UIProvider>
	);
}
