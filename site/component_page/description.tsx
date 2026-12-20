import { InlineCode } from '#site/component_page/inline_code.tsx';
import {
	type DescriptionBlock,
	reflowDescription,
} from '#site/component_page/reflow_description.ts';

const Block = ({ block }: { readonly block: DescriptionBlock }) => {
	if (block.kind === 'paragraph') {
		return (
			<p className="m-0">
				<InlineCode text={block.text} />
			</p>
		);
	}
	return (
		<ul className="m-0 pl-4">
			{block.items.map((item) => (
				<li key={item}>
					<InlineCode text={item} />
				</li>
			))}
		</ul>
	);
};

/** The JSDoc of a prop, a token or a hook. */
export const Description = ({ text }: { readonly text: string }) => (
	<div className="flex flex-col gap-2">
		{reflowDescription(text).map((block) => (
			<Block key={JSON.stringify(block)} block={block} />
		))}
	</div>
);
