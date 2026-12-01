# @minimalstuff/ui

A small, unambitious React component library, styled with UnoCSS and focused on accessibility.

Browse every component in the [Storybook](https://minimalstuff.github.io/ui/) (latest release), or the [`next` Storybook](https://minimalstuff.github.io/ui/next/) built from `main`.

## Install

```bash
pnpm add @minimalstuff/ui react react-dom
```

Requires React 19.

## Use the components

```tsx
import { Button } from '@minimalstuff/ui';
import '@minimalstuff/ui/style.css';

export function App() {
	return <Button color="primary">Click me</Button>;
}
```

The `@minimalstuff/ui/style.css` import is required for styles and icons to render. It can load before your app's own utilities (UnoCSS or Tailwind): component sizing does not depend on load order.

### Mount the providers

`Modal` and `ConfirmModal` are opened with `Modal.call(...)` and `ConfirmModal.call(...)`, and render where `<ModalProvider />` is mounted. `UIProvider` overrides the default English labels (close, confirm, no results…) for every component below it; mount `ModalProvider` inside it so modals receive the labels too.

```tsx
import { ModalProvider, UIProvider } from '@minimalstuff/ui';

export function Root() {
	return (
		<UIProvider labels={{ close: 'Fermer' }}>
			<App />
			<ModalProvider />
		</UIProvider>
	);
}
```

For French, pass the bundled preset: `<UIProvider labels={FRENCH_UI_LABELS}>` (import `FRENCH_UI_LABELS` from `@minimalstuff/ui`).

### Toasts

Mount `<Toaster />` once at the app root, then call `toast()` from anywhere (event handlers, services, outside React).

```tsx
import { Toaster, toast } from '@minimalstuff/ui';

export function Root() {
	return (
		<>
			<App />
			<Toaster position="bottom-right" />
		</>
	);
}

toast.success('Saved');
toast.error('Could not save', { description: 'Check your connection.' });
```

Only the first mounted `Toaster` renders. Toasts sit above `Modal` and `Drawer`. Warning and error toasts, and toasts with an action, stay until dismissed, because a Modal's focus trap keeps toasts out of keyboard reach. Press F8 to jump to the toasts and F8 again to return to where you were; Escape closes the focused toast. F8 does nothing while a Modal or Drawer is open. Move the stack with the `--ms-toast-offset-bottom` and `--ms-toast-offset-top` CSS custom properties (default: 1rem plus the safe-area inset).

`ToastProvider` and `useToast()` still work but are deprecated: mount `<Toaster />` and call `toast()` instead.

### Dark mode

Dark styles apply when `<html>` has the `dark` class. `useThemeStore` (and the `ThemeToggle` built on it) sets that class when you change the `light`, `dark` or `system` preference, and keeps it in `localStorage`.

Importing the library does nothing by itself: call `startThemeSync()` once at startup, before the first render. It applies the stored theme to the document, then keeps the store and the document in step with other tabs (`storage` event) and with the OS (`prefers-color-scheme`, while the theme is `system`). `ThemeToggle` and `useThemeStore` alone do not apply the stored theme and do not follow other tabs or the OS. In development they log a warning, once, when a component subscribes to the store or `setTheme` is called while the sync was never started.

`startThemeSync()` returns a cleanup function that removes its listeners. Calling it again while started installs nothing and returns the same cleanup, so React StrictMode is safe. On the server it does nothing.

Call it at module level in the client entry only, never from a component effect (`useEffect`, `useLayoutEffect`): child effects run first, so components would subscribe before it and the development warning would fire.

```tsx
// Vite SPA: src/main.tsx
import { startThemeSync } from '@minimalstuff/ui';

startThemeSync();
createRoot(document.getElementById('root')!).render(<App />);
```

```tsx
// AdonisJS + Inertia: inertia/app/app.tsx (the client entry, not the SSR entry)
import { startThemeSync } from '@minimalstuff/ui';

startThemeSync();
```

```tsx
// TanStack Start: top of src/routes/__root.tsx
import { startThemeSync } from '@minimalstuff/ui';

startThemeSync();
```

`__root.tsx` also runs on the server, which is safe: `startThemeSync()` does nothing there.

To avoid a light flash before your bundle runs, inline `THEME_INIT_SCRIPT` in `<head>`, before the stylesheet. It reads the same `localStorage` key as the store and sets the `dark` class the same way. It is still needed: `startThemeSync()` only runs once your bundle has loaded.

```tsx
import { THEME_INIT_SCRIPT } from '@minimalstuff/ui';

<head>
	<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
	<link rel="stylesheet" href="/style.css" />
</head>;
```

#### Status bar and `theme-color`

To make the browser or installed PWA status bar follow the theme, add a `theme-color` meta with a `data-light` and a `data-dark` color. `THEME_INIT_SCRIPT` and `useThemeStore` copy the matching one into `content` every time the theme is applied (init script, `startThemeSync()`, `setTheme`, OS change while on `system`, another tab). Updates from the OS and from other tabs only happen once `startThemeSync()` has been called. A meta without both attributes is left alone, and without such a meta nothing changes.

```html
<head>
	<meta
		name="theme-color"
		content="#ffffff"
		data-light="#ffffff"
		data-dark="#0b0b0b"
	/>
	<script>
		/* THEME_INIT_SCRIPT */
	</script>
</head>
```

- Put the meta before the script in `<head>`.
- Remove any other `theme-color` meta, notably ones with a `media` attribute: the first matching one wins.
- Keep the meta in the static HTML. A meta recreated by a `<head>` manager (Inertia `<Head>`, react-helmet) is not resynced.

With a strict Content-Security-Policy, either add the script's SHA-256 hash to `script-src` (`'sha256-<hash>'`), or write `THEME_INIT_SCRIPT` to a file at build time and load it with `<script src>`. Compute the hash with:

```bash
node --input-type=module -e "import { THEME_INIT_SCRIPT } from '@minimalstuff/ui'; import { createHash } from 'node:crypto'; console.log(createHash('sha256').update(THEME_INIT_SCRIPT).digest('base64'))"
```

The hash changes if a release changes the script: recompute it when you upgrade.

### Bottom sheets

`BottomSheet` is a modal sheet attached to the bottom edge at every viewport width. Set its height per sheet with the `--ms-sheet-height` custom property (default `85svh`): `height="auto"` fits the content up to that height, `height="fixed"` uses exactly that height.

```tsx
<BottomSheet
  isOpen={isOpen}
  onClose={close}
  title="Comments"
  height="fixed"
  panelClassName="[--ms-sheet-height:76svh]"
  footer={<CommentComposer />}
  expandable
>
  …
</BottomSheet>
```

Drag the handle (mouse, pen) or the header and body (touch, once the body is scrolled to the top) down to close it; the close button, Escape and the backdrop stay available. With `expandable`, dragging the handle or the header up expands the sheet to full screen like the header button; an upward move in the body stays a scroll. Put `data-sheet-no-drag` on an element, such as a custom slider, to keep touches there from dragging the sheet. While a sheet is open it follows the virtual keyboard (`window.visualViewport`), and bottom toasts move to the top.

### Modals and drawers lock page scroll

While a `Modal` or `Drawer` is open, page scroll is locked on `<html>`. The scrollbar width this frees is compensated with right padding on `<html>`, so the page does not shift. That padding does not move `position: fixed` elements: anchor right-aligned ones with `right: var(--ms-scrollbar-compensation, 0px)`. Paint the page background on `<html>` or `<body>` rather than only on a wrapper element, or the padding shows the root's background as a strip on the right.

### Touch targets

Controls keep their compact size unless you opt in. Set `--ms-control-min-height` and every styled control grows to at least that height: `Button`, `IconButton` (width too, so it stays square), `Input`, `Select`, `Combobox`, `MultiCombobox`, the tabs of `Tabs`, and so `SplitButton` and `CopyButton`, which are built from them. Components with `unstyled` do not read it. `Textarea`, `Checkbox`, `RadioOptions`, `Switch`, `Badge` and `Kbd` are left out.

```css
@media (pointer: coarse) {
  :root {
    --ms-control-min-height: 2.75rem;
  }
}
```

The variable inherits, so you can scope it to a container, or reset it to `0px` in a dense toolbar. Without it nothing changes. Every control already meets the 24 px minimum of WCAG 2.5.8 (AA); 44 px is WCAG 2.5.5 (AAA), which this variable lets you reach on touch screens.

### Side panel

`SidePanel` is a non-modal panel docked to one side, for something the user works with beside the page (an assistant, a details column). Use `Drawer` instead when the panel should block the page: `SidePanel` has no backdrop, no focus trap and no scroll lock, and the page stays usable. From the `overlayBelow` breakpoint up (`xl`, 1280 px, by default) it is a sticky column of the layout, so put it in a flex row next to `<main>` and the page reflows. Below it, the panel covers part of the page without a backdrop: do not open it by default at that width, since it can hide the focused control (WCAG 2.4.11). It unmounts after its exit, so keep its open state in your own store.

```tsx
<div className="flex">
  <main className="min-w-0 flex-1">…</main>
  <SidePanel isOpen={isOpen} onClose={close} title="Details" footer={<NoteComposer />}>
    …
  </SidePanel>
</div>
```

Focus never moves on its own. Pass `focusOnOpen` when the user opened the panel (a button press), not when it opens by default or on a route change; focus then goes to `initialFocusRef`, else the heading. On close, focus moves only if it was inside the panel: to `returnFocusRef`, else to the element focused when the panel opened, else to `<main>`. A floating button that unmounts while the panel is open needs `returnFocusRef`:

```tsx
const openerRef = useRef<HTMLButtonElement>(null)

{!isOpen && <IconButton ref={openerRef} icon="i-mdi-information-outline" aria-label="Show details" onClick={open} />}
<SidePanel isOpen={isOpen} onClose={close} title="Details" focusOnOpen returnFocusRef={openerRef}>
  …
</SidePanel>
```

Escape inside the panel closes it, unless a `Modal`, `Drawer` or `BottomSheet` is open.

### Tab bar

`TabBar` is a bottom navigation for a few top-level destinations on a phone. It is site navigation (a `<nav>` holding a list of links), not an ARIA `tablist`. `TabBarLink` renders an `<a>` with an icon and a short label; mark the current page with `aria-current="page"`.

```tsx
<TabBar aria-label="Main" className="fixed inset-x-0 bottom-0">
  <TabBarLink href="/" icon="i-mdi-home" aria-current="page">Home</TabBarLink>
  <TabBarLink href="/search" icon="i-mdi-magnify">Search</TabBarLink>
  <TabBarLink href="/inbox" icon="i-mdi-inbox">Inbox</TabBarLink>
</TabBar>
```

With TanStack Router, wrap the link once. The router sets `aria-current="page"` on the active link; give the `/` link `activeOptions={{ exact: true }}`, or it is current on every route.

```tsx
const TabBarRouterLink = createLink(TabBarLink)

<TabBarRouterLink to="/" activeOptions={{ exact: true }} icon="i-mdi-home">Home</TabBarRouterLink>
```

The bar is static: you position it. When it is fixed, keep focused controls and bottom toasts clear of it with `scroll-padding-bottom` on `html` and `--ms-toast-offset-bottom`:

```css
html {
  scroll-padding-bottom: 5rem;
}
:root {
  --ms-toast-offset-bottom: calc(5rem + env(safe-area-inset-bottom));
}
```

## Why

- **Purpose**: the components shared by my own apps, so each app stops re-implementing accessible dialogs, menus, fields and toasts.
- **Users**: about fifteen apps of mine (Vite SPAs, AdonisJS + Inertia, TanStack Start), several with SSR. Anyone else may use it, but their needs do not drive the roadmap.
- **Stakes**: an upgrade must not silently break a consumer (behaviour, SSR, dark mode), and an app must only pay for the components it imports.
- **Non-goals**: being a general-purpose design system, theming beyond light and dark, supporting React before 19 or CommonJS.
- **Hard constraints**: React 19, ESM only, UnoCSS (presetWind4) with one stylesheet, SSR-safe imports (no DOM access at module load), WCAG 2.2 AA behaviour (focus, keyboard, ARIA) without changing the existing colours, borders or spacing.

## Develop

```bash
pnpm install
pnpm dev
```

`pnpm dev` starts Storybook on port 6006, or on `STORYBOOK_PORT` when set (devslot sets it per checkout).

Before pushing, run what CI runs (see [`ci.yml`](.github/workflows/ci.yml)):

```bash
pnpm verify
```

`pnpm test:stories` runs the stories in a real browser and needs Playwright's Chromium once: `pnpm exec playwright install chromium`.

To change the library from a project that uses it, see [docs/developing_from_a_consumer.md](docs/developing_from_a_consumer.md).

Releases follow [docs/releasing.md](docs/releasing.md). Changes are listed in the [CHANGELOG](CHANGELOG.md).

## Report a bug

Open an issue on [GitHub Issues](https://github.com/minimalstuff/ui/issues).

## License

[MIT](LICENSE)
