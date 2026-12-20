import { SegmentedControl } from '#components/segmented_control/segmented_control';
import {
	buildChannelUrl,
	type Channel,
} from '#site/shell/build_channel_url.ts';

const CHANNELS: readonly Channel[] = ['stable', 'next'];

function openChannel(channel: Channel): void {
	const target = buildChannelUrl(
		channel,
		import.meta.env.SITE_CHANNEL,
		import.meta.env.BASE_URL
	);
	window.location.assign(new URL(target, window.location.href));
}

export function ChannelSwitch() {
	const options = CHANNELS.map((channel) => ({
		value: channel,
		label: channel,
		disabled: import.meta.env.DEV && channel !== import.meta.env.SITE_CHANNEL,
	}));

	return (
		<SegmentedControl
			legend="Release channel"
			hideLegend
			options={options}
			value={import.meta.env.SITE_CHANNEL}
			onChange={openChannel}
		/>
	);
}
