type PanelHeadingProps = { title: string; hint?: string };

export const PanelHeading = ({ title, hint }: Readonly<PanelHeadingProps>) => (
	<h2 className="theme-gen-heading">
		{title}
		{hint ? <small>{hint}</small> : null}
	</h2>
);
