import { useEffect, useRef, useState, type ReactNode } from 'react';

import { type CopyButtonDefaults } from '#components/copy_button/copy_button_defaults';
import { IconButtonBase } from '#components/icon_button/icon_button_base';
import { type ButtonStyle } from '#components/shared/button_style';
import {
	type ButtonColor,
	type ButtonVariant,
} from '#components/shared/button_styles';
import { type Radius } from '#components/shared/radius';
import { DEFAULT_COPY_LABEL } from '#components/ui_provider/ui_labels';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import { useLabels } from '#components/ui_provider/use_labels';
import { surfaceError } from '#lib/surface_error';

const COPIED_INDICATOR_TIMEOUT = 2_000;
const ANNOUNCEMENT_REFRESH_DELAY = 0;

export type { CopyButtonDefaults } from '#components/copy_button/copy_button_defaults';

// See Button's `FlatButtonStyle` for why this cast is here.
type FlatCopyButtonStyle = {
	unstyled?: boolean;
	variant?: ButtonVariant;
	color?: ButtonColor;
	radius?: Radius;
};

export type CopyButtonProps = {
	/** The text copied to the clipboard. */
	value: string;
	/**
	 * Render prop for a custom control. Omit it to get the default icon button,
	 * which swaps its copy icon for a check while `copied`.
	 */
	children?: (props: {
		copied: boolean;
		copy: () => void | Promise<void>;
	}) => ReactNode;
	/** Accessible name of the default icon button. Defaults to `labels.copy`. */
	label?: string;
	/** Called with the error when the clipboard refuses the copy. */
	onError?: (error: unknown) => void;
} & CopyButtonDefaults;

export function CopyButton(copyButtonProps: Readonly<CopyButtonProps>) {
	const mergedProps = useComponentDefaults('CopyButton', copyButtonProps);
	const {
		value,
		children,
		label,
		onError,
		size,
		className,
		unstyled = false,
		variant,
		color,
		radius,
	} = mergedProps as CopyButtonProps & FlatCopyButtonStyle;
	const styleProps: ButtonStyle = unstyled
		? { unstyled: true }
		: { variant, color, radius };
	const labels = useLabels();
	const [copied, setCopied] = useState(false);
	const [announcement, setAnnouncement] = useState('');
	const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
	const announcementTimeoutRef =
		useRef<ReturnType<typeof setTimeout>>(undefined);

	useEffect(
		() => () => {
			clearTimeout(timeoutRef.current);
			clearTimeout(announcementTimeoutRef.current);
		},
		[]
	);

	const announceCopied = () => {
		clearTimeout(announcementTimeoutRef.current);
		setAnnouncement('');
		announcementTimeoutRef.current = setTimeout(
			() => setAnnouncement(labels.copied),
			ANNOUNCEMENT_REFRESH_DELAY
		);
	};

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(value);
			setCopied(true);
			announceCopied();
			clearTimeout(timeoutRef.current);
			timeoutRef.current = setTimeout(() => {
				setCopied(false);
				setAnnouncement('');
			}, COPIED_INDICATOR_TIMEOUT);
		} catch (error) {
			surfaceError(error, onError);
		}
	};

	// oxlint-disable-next-line react/refs -- copy is an event handler passed to a render prop; it reads timeoutRef.current only when invoked, never during render
	const customContent = children?.({ copied, copy });
	const content =
		customContent ??
		(children ? null : (
			<IconButtonBase
				icon={copied ? 'ms-icon-check' : 'ms-icon-copy'}
				aria-label={label ?? labels.copy ?? DEFAULT_COPY_LABEL}
				onClick={() => void copy()}
				size={size}
				className={className}
				slotName="copy-button"
				{...styleProps}
			/>
		));

	return (
		<>
			{content}
			<span role="status" className="ms-sr-only">
				{announcement}
			</span>
		</>
	);
}
