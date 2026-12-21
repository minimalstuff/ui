import { RadioOptions } from '#components/radio_options/radio_options';

const PLANS = [
	{
		value: 'free',
		label: 'Free',
		description: 'Up to 3 projects',
		icon: 'i-mdi-sprout-outline',
	},
	{
		value: 'pro',
		label: 'Pro',
		description: 'Unlimited projects',
		icon: 'i-mdi-lightning-bolt',
	},
	{
		value: 'enterprise',
		label: 'Enterprise',
		description: 'Custom limits',
		icon: 'i-mdi-domain',
	},
];

export function HorizontalWithDescriptionsExample() {
	return (
		<RadioOptions
			label="Subscription plan"
			orientation="horizontal"
			options={PLANS}
		/>
	);
}
