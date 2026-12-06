import { Alert } from '#components/alert/alert';
import { Button } from '#components/button/button';
import { Checkbox } from '#components/checkbox/checkbox';
import { Chip } from '#components/chip/chip';
import { Highlight } from '#components/highlight/highlight';
import { Input } from '#components/input/input';
import { Kbd } from '#components/kbd/kbd';
import { Notice } from '#components/notice/notice';
import { RadioOptions } from '#components/radio_options/radio_options';
import { SegmentedControl } from '#components/segmented_control/segmented_control';
import { Select } from '#components/select/select';
import { Switch } from '#components/switch/switch';
import {
	Bars,
	Line,
	Person,
	SceneCard,
	Split,
	Stack,
} from '#storybook/theme_generator/scene_blocks';

const REGIONS = [
	{ value: 'eu', label: 'Europe' },
	{ value: 'us', label: 'United States' },
];
const FREQUENCIES = [
	{ value: 'd', label: 'Daily' },
	{ value: 'w', label: 'Weekly' },
	{ value: 'n', label: 'Never' },
];
const WEEK_REVENUE = [34, 52, 41, 66, 58, 79, 92];

const ignoreChange = () => undefined;

const SignIn = () => (
	<SceneCard
		title="Create your workspace"
		description="Free for teams of up to five."
	>
		<Input label="Workspace name" placeholder="Atlas" />
		<Input
			label="Work email"
			defaultValue="camille@"
			error="Enter a complete email address."
		/>
		<Select label="Region" options={REGIONS} />
		<Checkbox label="Send me product news" defaultChecked />
		<Button fullWidth>Create workspace</Button>
	</SceneCard>
);

const Revenue = () => (
	<SceneCard
		title="€18,240"
		description="Revenue this week, up 12% on last week."
	>
		<Bars values={WEEK_REVENUE} label="Weekly revenue, rising" />
		<Split
			start={<Button variant="subtle">View report</Button>}
			end={
				<Button variant="ghost" color="neutral">
					Export
				</Button>
			}
		/>
	</SceneCard>
);

const Team = () => (
	<SceneCard title="Team" description="Three people have access.">
		<Person
			name="Camille Martin"
			email="camille@example.com"
			badge="Owner"
			color="primary"
		/>
		<Person
			name="Noor Haddad"
			email="noor@example.com"
			badge="Active"
			color="success"
		/>
		<Person
			name="Sam Keller"
			email="sam@example.com"
			badge="Invited"
			color="warning"
		/>
		<Button variant="outline" color="neutral" fullWidth>
			Invite someone
		</Button>
	</SceneCard>
);

const Preferences = () => (
	<SceneCard title="Notifications">
		<Switch
			label="Email digest"
			description="Every Monday morning."
			defaultChecked
		/>
		<Switch label="Mentions" description="As soon as someone names you." />
		<SegmentedControl
			legend="Frequency"
			name="frequency"
			value="w"
			onChange={ignoreChange}
			options={FREQUENCIES}
		/>
	</SceneCard>
);

const Feedback = () => (
	<Stack>
		<Alert tone="success" title="Deployment finished">
			Version 2.4 is live.
		</Alert>
		<Alert tone="danger" title="Payment declined">
			Update your card to keep the workspace.
		</Alert>
		<Notice tone="warning">Your trial ends in 3 days.</Notice>
	</Stack>
);

const Search = () => (
	<SceneCard title="Search">
		<Input label="Find a document" placeholder="Title or author" />
		<Line>
			<Chip pressed onClick={ignoreChange}>
				Drafts
			</Chip>
			<Chip pressed={false} onClick={ignoreChange}>
				Shared
			</Chip>
			<Chip pressed={false} onClick={ignoreChange}>
				Archived
			</Chip>
		</Line>
		<p>
			<Highlight text="Quarterly roadmap" ranges={[0, 9]} />
		</p>
		<p className="s-hint">
			Press <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> from anywhere.
		</p>
	</SceneCard>
);

export const SampleDialog = () => (
	<div className="s-backdrop">
		<div className="s-dialog">
			<strong>Delete this project?</strong>
			<p>Its 14 documents are removed for everyone.</p>
			<Line>
				<Button color="danger">Delete project</Button>
				<Button variant="ghost" color="neutral">
					Cancel
				</Button>
			</Line>
			<span className="s-tooltip">This cannot be undone</span>
		</div>
	</div>
);

const Plan = () => (
	<SceneCard title="Plan">
		<RadioOptions
			label="Billing"
			name="plan"
			options={['Monthly', 'Yearly, two months free']}
			defaultValue="Monthly"
		/>
		<Line>
			<Button>Upgrade</Button>
			<Button variant="outline" color="neutral">
				Compare plans
			</Button>
		</Line>
	</SceneCard>
);

export const OverviewScene = () => (
	<div className="s-masonry">
		<SignIn />
		<Revenue />
		<Team />
		<Preferences />
		<Feedback />
		<Search />
		<SampleDialog />
		<Plan />
	</div>
);
