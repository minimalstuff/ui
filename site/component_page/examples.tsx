import { CodeBlock } from '#site/component_page/code_block.tsx';
import { InlineCode } from '#site/component_page/inline_code.tsx';
import { toPublicImports } from '#site/component_page/to_public_imports.ts';
import type { ComponentExample } from '#site/docs_format.ts';

const Example = ({ example }: { readonly example: ComponentExample }) => (
	<section className="flex flex-col gap-3">
		<div>
			<h3 className="m-0 text-base font-semibold">{example.name}</h3>
			<p className="m-0 text-sm text-[var(--ms-color-ink-muted)]">
				<InlineCode text={example.description} />
			</p>
		</div>
		<div className="rounded-md border border-[var(--ms-color-border)] bg-[var(--ms-color-surface)] p-4">
			<example.component />
		</div>
		<details>
			<summary className="cursor-pointer text-sm">
				Code of the {example.name} example
			</summary>
			<CodeBlock
				code={toPublicImports(example.source)}
				label={`${example.name} code`}
			/>
		</details>
	</section>
);

export const Examples = ({
	examples,
}: {
	readonly examples: readonly ComponentExample[];
}) => (
	<div className="flex flex-col gap-8">
		<h2 className="m-0 text-xl font-semibold">Examples</h2>
		{examples.map((example) => (
			<Example key={example.name} example={example} />
		))}
	</div>
);
