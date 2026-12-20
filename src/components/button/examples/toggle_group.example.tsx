import { useState } from 'react';

import { Button } from '#components/button/button';

const FORMATS = ['bold', 'italic', 'underline'] as const;

export function ToggleGroupExample() {
	const [activeFormats, setActiveFormats] = useState<readonly string[]>([
		'bold',
	]);
	const toggleFormat = (format: string) =>
		setActiveFormats((current) =>
			current.includes(format)
				? current.filter((activeFormat) => activeFormat !== format)
				: [...current, format]
		);

	return (
		<div role="group" aria-label="Text format" className="flex gap-2">
			{FORMATS.map((format) => (
				<Button
					key={format}
					variant="outline"
					color="neutral"
					pressed={activeFormats.includes(format)}
					onClick={() => toggleFormat(format)}
				>
					{format}
				</Button>
			))}
		</div>
	);
}
