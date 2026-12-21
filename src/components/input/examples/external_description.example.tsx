import { Input } from '#components/input/input';

export function ExternalDescriptionExample() {
	return (
		<div className="w-80 max-w-full">
			<p id="email-hint" className="mb-1 text-sm">
				We will only use this to send receipts.
			</p>
			<Input
				label="Email"
				aria-describedby="email-hint"
				error="Invalid email"
			/>
		</div>
	);
}
