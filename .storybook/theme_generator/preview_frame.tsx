import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

import { copyHostStyles } from '#storybook/theme_generator/copy_host_styles.ts';
import { PREVIEW_SCENE_CSS } from '#storybook/theme_generator/preview_scene_css.ts';

const THEME_STYLE_ID = 'theme-generator-sheet';
const FRAME_DOCUMENT =
	'<!doctype html><html lang="en"><head></head><body></body></html>';

type PreviewFrameProps = {
	mode: 'light' | 'dark';
	/** The derive stylesheet then the theme: everything a document needs to wear the theme. */
	sheet: string;
	title: string;
	children: ReactNode;
};

function writeSheet(frameDocument: Document, sheet: string): void {
	const existing = frameDocument.getElementById(THEME_STYLE_ID);
	const style = existing ?? frameDocument.createElement('style');
	style.id = THEME_STYLE_ID;
	style.textContent = sheet;
	if (!style.isConnected) frameDocument.head.append(style);
}

/**
 * One preview in its own document, so a theme and a colour mode never leak
 * into the docs page around it: the library's stylesheets are copied in, the
 * mode is the `dark` class of its root, and the theme sheet is its own.
 */
export function PreviewFrame({
	mode,
	sheet,
	title,
	children,
}: Readonly<PreviewFrameProps>) {
	const frameReference = useRef<HTMLIFrameElement>(null);
	const [body, setBody] = useState<HTMLElement | null>(null);

	const handleLoad = () => {
		const frameDocument = frameReference.current?.contentDocument;
		if (!frameDocument) return;
		copyHostStyles(document, frameDocument);
		const sceneStyle = frameDocument.createElement('style');
		sceneStyle.textContent = PREVIEW_SCENE_CSS;
		frameDocument.head.append(sceneStyle);
		setBody(frameDocument.body);
	};

	useEffect(() => {
		const frameDocument = frameReference.current?.contentDocument;
		if (!frameDocument || !body) return;
		writeSheet(frameDocument, sheet);
	}, [sheet, body]);

	useEffect(() => {
		const root = frameReference.current?.contentDocument?.documentElement;
		if (!root || !body) return;
		root.classList.toggle('dark', mode === 'dark');
		root.style.setProperty('color-scheme', mode);
	}, [mode, body]);

	return (
		<>
			<iframe
				ref={frameReference}
				className="theme-gen-frame"
				title={title}
				srcDoc={FRAME_DOCUMENT}
				onLoad={handleLoad}
			/>
			{body ? createPortal(children, body) : null}
		</>
	);
}
