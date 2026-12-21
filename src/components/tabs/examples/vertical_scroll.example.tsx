import { PanelText } from '#components/tabs/examples/panel_text.example';
import { Tabs } from '#components/tabs/tabs';

const VIEWPORT_HEIGHT_PX = 240;
const ITEM_COUNT = 12;
const PARAGRAPH_COUNT = 10;

const ITEMS = Array.from({ length: ITEM_COUNT }, (_, index) => ({
	title: `Section ${index + 1}`,
	content: (
		<div className="space-y-2">
			{Array.from({ length: PARAGRAPH_COUNT }, (_, line) => (
				<PanelText
					key={line}
					text={`Section ${index + 1}, paragraph ${line + 1}.`}
				/>
			))}
		</div>
	),
}));

export function VerticalScrollExample() {
	return (
		<div className="flex w-120 flex-col" style={{ height: VIEWPORT_HEIGHT_PX }}>
			<Tabs
				aria-label="Vertical tabs"
				orientation="vertical"
				items={ITEMS}
				className="min-h-0 flex-1"
			/>
		</div>
	);
}
