import { useRef, useState } from 'react';

import { Alert } from '#components/alert/alert';

export function DismissibleExample() {
	const [isVisible, setIsVisible] = useState(true);
	const headingReference = useRef<HTMLHeadingElement>(null);

	const handleDismiss = () => {
		setIsVisible(false);
		headingReference.current?.focus();
	};

	return (
		<div className="flex flex-col gap-3">
			<h4
				ref={headingReference}
				tabIndex={-1}
				className="text-lg font-semibold"
			>
				Notifications
			</h4>
			{isVisible && (
				<Alert tone="warning" title="Maintenance" onDismiss={handleDismiss}>
					The service will be unavailable tonight.
				</Alert>
			)}
		</div>
	);
}
