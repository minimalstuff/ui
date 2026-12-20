import { Spinner } from '#components/spinner/spinner';

export function CustomClassesExample() {
	return (
		<Spinner
			label="Saving changes"
			className="rounded-md bg-blue-100 px-3 py-2 dark:bg-blue-900"
			iconClassName="text-blue-700 dark:text-blue-300"
			labelClassName="font-semibold"
		/>
	);
}
