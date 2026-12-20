import { Button } from '#components/button/button';
import { CopyButton } from '#components/copy_button/copy_button';

export function CustomControlExample() {
	return (
		<CopyButton value="npm install @minimalstuff/ui">
			{({ copied, copy }) => (
				<Button
					variant={copied ? 'outline' : 'solid'}
					color={copied ? 'success' : 'primary'}
					onClick={() => void copy()}
				>
					{copied ? 'Copied' : 'Copy'}
				</Button>
			)}
		</CopyButton>
	);
}
