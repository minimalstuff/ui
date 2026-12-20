import { CopyButton } from '#components/copy_button/copy_button';
import { ScrollFrame } from '#site/component_page/scroll_frame.tsx';

type CodeBlockProps = {
	code: string;
	/** Names the block for screen readers. */
	label: string;
};

export const CodeBlock = ({ code, label }: Readonly<CodeBlockProps>) => (
	<div className="m-0 flex items-start rounded-md border border-[var(--ms-color-border)] bg-[var(--ms-color-surface)]">
		<ScrollFrame label={label} className="min-w-0 flex-1 overflow-x-auto">
			<pre className="m-0 w-fit p-3 text-xs leading-relaxed [tab-size:2]">
				<code>{code}</code>
			</pre>
		</ScrollFrame>
		<div className="shrink-0 p-1.5">
			<CopyButton value={code} label={`Copy ${label}`} />
		</div>
	</div>
);
