import { Button } from '#components/button/button';
import { Input } from '#components/input/input';
import { Modal } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';
import { Select } from '#components/select/select';
import { Textarea } from '#components/textarea/textarea';

const COUNTRY_OPTIONS = [
	{ value: 'us', label: 'United States' },
	{ value: 'ca', label: 'Canada' },
	{ value: 'uk', label: 'United Kingdom' },
	{ value: 'fr', label: 'France' },
	{ value: 'de', label: 'Germany' },
];

function openModal(): void {
	void Modal.call({
		title: 'Complete profile',
		size: 'lg',
		children: (
			<>
				<div className="space-y-4">
					<div className="grid grid-cols-2 gap-4">
						<Input label="First name" required placeholder="John" />
						<Input label="Last name" required placeholder="Doe" />
					</div>
					<Input
						label="Email"
						type="email"
						required
						placeholder="john.doe@example.com"
					/>
					<Input label="Phone" type="tel" placeholder="+1 234 567 8900" />
					<Input label="Address" placeholder="123 Main Street" />
					<div className="grid grid-cols-2 gap-4">
						<Input label="City" placeholder="New York" />
						<Input label="State" placeholder="NY" />
					</div>
					<Input label="ZIP code" placeholder="10001" />
					<Select
						label="Country"
						options={COUNTRY_OPTIONS}
						placeholder="Select a country"
						required
					/>
					<Input label="Company" placeholder="Acme Inc." />
					<Input label="Job title" placeholder="Software Engineer" />
					<Textarea
						label="Bio"
						placeholder="Tell us about yourself..."
						rows={4}
					/>
					<Input label="Website" type="url" placeholder="https://example.com" />
					<Input
						label="LinkedIn"
						type="url"
						placeholder="https://linkedin.com/in/username"
					/>
					<Input
						label="Twitter"
						type="url"
						placeholder="https://twitter.com/username"
					/>
					<Textarea
						label="Additional notes"
						placeholder="Any additional information..."
						rows={3}
					/>
				</div>
				<ModalFooter>
					<Button variant="subtle" color="neutral" size="sm">
						Cancel
					</Button>
					<Button size="sm">Save profile</Button>
				</ModalFooter>
			</>
		),
	});
}

export function LongFormExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
