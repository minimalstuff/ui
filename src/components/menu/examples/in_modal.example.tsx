import { Button } from '#components/button/button';
import { OptionsMenu } from '#components/menu/examples/options_menu.example';
import { Modal } from '#components/modal/modal';

function openModal(): void {
	void Modal.call({
		title: 'Item actions',
		children: (
			<div className="flex flex-col gap-4">
				<p>A short dialog.</p>
				<div>
					<OptionsMenu />
				</div>
			</div>
		),
	});
}

export function InModalExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
