import { buttonClassName } from '#components/button/button_class_name';

export function LinkExample() {
	return (
		<div className="flex flex-wrap items-center gap-3">
			<a href="#playground" className={buttonClassName()}>
				Read the docs
			</a>
			<a
				href="#playground"
				className={buttonClassName({ variant: 'outline', color: 'neutral' })}
			>
				Outline link
			</a>
		</div>
	);
}
