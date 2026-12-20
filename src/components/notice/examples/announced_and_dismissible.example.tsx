import { useRef, useState } from 'react';

import { Button } from '#components/button/button';
import { Notice } from '#components/notice/notice';

export function AnnouncedAndDismissibleExample() {
	const [isOpen, setIsOpen] = useState(true);
	const showButtonRef = useRef<HTMLButtonElement>(null);

	const dismiss = () => {
		setIsOpen(false);
		showButtonRef.current?.focus();
	};

	return (
		<div className="flex flex-col items-start gap-3">
			<Button ref={showButtonRef} onClick={() => setIsOpen(true)}>
				Show the notice
			</Button>
			<Notice as="output" onDismiss={dismiss} dismissLabel="Dismiss">
				{isOpen ? 'You are offline.' : null}
			</Notice>
		</div>
	);
}
