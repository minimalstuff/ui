import { useEffect, useRef, type ReactNode } from 'react';

type SheetDialogProps = {
	title: string;
	isOpen: boolean;
	onClose: () => void;
	children: ReactNode;
};

/** A side sheet on the native modal `dialog`: focus trap, Escape and backdrop come from the browser. */
export function SheetDialog({
	title,
	isOpen,
	onClose,
	children,
}: Readonly<SheetDialogProps>) {
	const dialogReference = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogReference.current;
		if (!dialog) return;
		if (isOpen && !dialog.open) dialog.showModal();
		if (!isOpen && dialog.open) dialog.close();
	}, [isOpen]);

	return (
		<dialog
			ref={dialogReference}
			className="theme-gen-sheet"
			aria-label={title}
			onClose={onClose}
		>
			<div className="theme-gen-sheet-body">
				<div className="theme-gen-row">
					<h2>{title}</h2>
					<button type="button" className="theme-gen-button" onClick={onClose}>
						Close
					</button>
				</div>
				{children}
			</div>
		</dialog>
	);
}
