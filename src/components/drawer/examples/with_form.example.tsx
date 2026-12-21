import { useState } from 'react';

import { Button } from '#components/button/button';
import { Drawer } from '#components/drawer/drawer';
import { Input } from '#components/input/input';

const FORM_ID = 'drawer-profile-form';

export function WithFormExample() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open drawer</Button>
			<Drawer
				title="Profile"
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				footer={
					<>
						<Button
							variant="subtle"
							color="neutral"
							size="sm"
							onClick={() => setIsOpen(false)}
						>
							Cancel
						</Button>
						<Button size="sm" type="submit" form={FORM_ID}>
							Save
						</Button>
					</>
				}
			>
				<form
					id={FORM_ID}
					className="space-y-4"
					onSubmit={(event) => {
						event.preventDefault();
						setIsOpen(false);
					}}
				>
					<Input label="Name" required placeholder="Enter a name" />
					<Input
						label="Email"
						type="email"
						required
						placeholder="you@example.com"
					/>
				</form>
			</Drawer>
		</>
	);
}
