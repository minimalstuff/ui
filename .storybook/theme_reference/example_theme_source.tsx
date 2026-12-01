import { ScrollRegion } from '#storybook/theme_reference/scroll_region';
type ExampleThemeSourceProps = {
	/** The stylesheet text, read from its file. */
	source: string;
	/** The path of the file, shown above the source. */
	path: string;
};

/** A complete example theme as its file reads, in a region that scrolls on its own. */
export const ExampleThemeSource = ({
	source,
	path,
}: Readonly<ExampleThemeSourceProps>) => (
	<figure className="theme-ref-source">
		<figcaption>
			<code className="theme-ref-code">{path}</code>
		</figcaption>
		<ScrollRegion label={`Source of ${path}`}>
			<pre className="theme-ref-pre">
				<code>{source}</code>
			</pre>
		</ScrollRegion>
	</figure>
);
