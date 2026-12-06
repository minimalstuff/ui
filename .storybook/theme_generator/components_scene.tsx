import type { ReactNode } from 'react';

import { Alert } from '#components/alert/alert';
import { Badge } from '#components/badge/badge';
import { Button } from '#components/button/button';
import { Checkbox } from '#components/checkbox/checkbox';
import { Input } from '#components/input/input';
import { Switch } from '#components/switch/switch';
import { Tabs } from '#components/tabs/tabs';
import { Textarea } from '#components/textarea/textarea';
import { SampleDialog } from '#storybook/theme_generator/overview_scene';
import { Line } from '#storybook/theme_generator/scene_blocks';

const COLORS = ['primary', 'neutral', 'danger', 'success', 'warning'] as const;
const ALERT_TONES = ['info', 'success', 'warning', 'danger'] as const;
const TAB_ITEMS = [
	{ title: 'Activity', content: 'Latest changes.' },
	{ title: 'Files', content: 'Files.' },
	{ title: 'Archived', content: 'Old.', disabled: true },
];

type BlockProps = { title: string; children: ReactNode };

const Block = ({ title, children }: Readonly<BlockProps>) => (
	<section className="s-block">
		<h3>{title}</h3>
		<Line>{children}</Line>
	</section>
);

export const ComponentsScene = () => (
	<>
		<Block title="Solid buttons">
			{COLORS.map((color) => (
				<Button key={color} color={color}>
					{color}
				</Button>
			))}
		</Block>
		<Block title="Outline buttons">
			{COLORS.map((color) => (
				<Button key={color} color={color} variant="outline">
					{color}
				</Button>
			))}
		</Block>
		<Block title="Subtle buttons">
			{COLORS.map((color) => (
				<Button key={color} color={color} variant="subtle">
					{color}
				</Button>
			))}
		</Block>
		<Block title="Button states">
			<Button variant="ghost">Ghost</Button>
			<Button disabled>Disabled</Button>
			<Button loading>Loading</Button>
		</Block>
		<Block title="Badges">
			{COLORS.map((color) => (
				<Badge key={color} color={color}>
					{color}
				</Badge>
			))}
			{COLORS.map((color) => (
				<Badge key={`subtle-${color}`} color={color} variant="subtle">
					{color}
				</Badge>
			))}
		</Block>
		<Block title="Fields">
			<Input label="Default" placeholder="Placeholder" />
			<Input label="Disabled" disabled defaultValue="Read only" />
			<Textarea label="Message" error="This field is required." />
		</Block>
		<Block title="Selection">
			<Checkbox label="Checked" defaultChecked />
			<Checkbox label="Unchecked" />
			<Switch label="On" defaultChecked />
			<Switch label="Off" />
		</Block>
		<Block title="Tabs">
			<Tabs aria-label="Sample tabs" items={TAB_ITEMS} />
		</Block>
		<Block title="Alerts">
			{ALERT_TONES.map((tone) => (
				<Alert key={tone} tone={tone} title={tone}>
					A short message.
				</Alert>
			))}
		</Block>
		<Block title="Overlays">
			<SampleDialog />
		</Block>
	</>
);
