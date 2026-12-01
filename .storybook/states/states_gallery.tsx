import type { ReactNode } from 'react';

import type { StateManifest } from '#storybook/states/state_manifest.ts';

type StatesGalleryProps<TProps> = {
	manifest: StateManifest<TProps>;
	render: (props: Readonly<TProps>) => ReactNode;
};

/** Renders every state of a manifest side by side, each in a wrapper named after it. */
export function StatesGallery<TProps>({
	manifest,
	render,
}: Readonly<StatesGalleryProps<TProps>>) {
	return (
		<div className="flex flex-wrap items-start gap-6">
			{manifest.states.map((state) => (
				<div
					key={state.name}
					data-ms-state={state.name}
					className="flex flex-col items-start gap-1"
				>
					<span className="text-xs">{state.name}</span>
					{render(state.props)}
				</div>
			))}
		</div>
	);
}
