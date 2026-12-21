import { useState } from 'react';

import { Button } from '#components/button/button';
import { Drawer } from '#components/drawer/drawer';
import { OptionsMenu } from '#components/menu/examples/options_menu.example';

export function InDrawerExample() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open drawer</Button>
			<Drawer
				title="Item actions"
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
			>
				<OptionsMenu side="left" />
			</Drawer>
		</>
	);
}
