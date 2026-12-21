import { DemoRail } from '#components/nav_rail/examples/demo_rail.example';

const SHORT_HEIGHT = '18rem';

export function ScrollsWhenTooShortExample() {
	return <DemoRail height={SHORT_HEIGHT} label="Primary, short" />;
}
