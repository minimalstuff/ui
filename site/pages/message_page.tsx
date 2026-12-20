type MessagePageProps = {
	title: string;
	message: string;
};

export const MessagePage = ({ title, message }: Readonly<MessagePageProps>) => (
	<>
		<h1 className="m-0 text-3xl font-semibold">{title}</h1>
		<p className="text-[var(--ms-color-ink-muted)]">{message}</p>
	</>
);
