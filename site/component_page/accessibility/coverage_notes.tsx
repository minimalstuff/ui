import type { TestGroup } from '#site/plugins/docs_data_types.ts';

const NOT_MEASURED = [
	'Keyboard operation and focus order',
	'What a screen reader announces',
	'Reading order, zoom and reflow',
	'Reduced motion',
	'The tinted fills of hover and press on the outline, ghost and subtle variants (the pairs above compute them for solid fills only)',
	'The colours as your browser draws them while you hover, press or focus',
];

export const NotMeasured = () => (
	<div>
		<h3 className="m-0 text-base font-semibold">Not measured here</h3>
		<ul className="m-0 pl-4">
			{NOT_MEASURED.map((item) => (
				<li key={item}>{item}</li>
			))}
		</ul>
	</div>
);

export const TestedBehaviours = ({
	testGroups,
}: {
	readonly testGroups: readonly TestGroup[];
}) => (
	<div>
		<h3 className="m-0 text-base font-semibold">Behaviours covered by tests</h3>
		<details>
			<summary className="cursor-pointer">
				{testGroups.flatMap((group) => group.tests).length} test names, read
				from the test files
			</summary>
			{testGroups.map((group) => (
				<div key={`${group.title}-${group.tests[0]}`}>
					<h4 className="mt-3 mb-0 text-sm font-semibold">{group.title}</h4>
					<ul className="m-0 pl-4">
						{group.tests.map((test) => (
							<li key={test}>{test}</li>
						))}
					</ul>
				</div>
			))}
		</details>
	</div>
);
