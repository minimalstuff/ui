import { createElement, type HTMLAttributes, type Ref } from 'react';

export type NoticeRootProps = HTMLAttributes<HTMLElement> & {
	as: 'div' | 'output' | 'section';
	ref?: Ref<HTMLElement>;
};

/** The box of a `Notice`, rendered as the element its `as` prop names. */
export function NoticeRoot({ as, ...props }: Readonly<NoticeRootProps>) {
	return createElement(as, props);
}
