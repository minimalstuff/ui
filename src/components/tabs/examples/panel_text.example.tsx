type PanelTextProps = {
	text: string;
};

export function PanelText({ text }: Readonly<PanelTextProps>) {
	return <p className="text-sm text-gray-700 dark:text-gray-300">{text}</p>;
}
