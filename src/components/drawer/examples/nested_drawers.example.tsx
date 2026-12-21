import { useState } from 'react';

import { Button } from '#components/button/button';
import { Drawer } from '#components/drawer/drawer';

export function NestedDrawersExample() {
	const [openCount, setOpenCount] = useState(0);
	const closeBoth = () => setOpenCount(0);

	return (
		<>
			<Button onClick={() => setOpenCount(1)}>Open the first drawer</Button>
			<Drawer title="First" isOpen={openCount > 0} onClose={closeBoth}>
				<Button onClick={() => setOpenCount(2)}>Open the second drawer</Button>
				<Drawer title="Second" isOpen={openCount > 1} onClose={closeBoth}>
					<Button onClick={closeBoth}>Close both</Button>
				</Drawer>
			</Drawer>
		</>
	);
}
