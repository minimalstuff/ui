# @minimalstuff/ui

A small, unambitious React component library, styled with UnoCSS and focused on accessibility.

Browse every component in the [documentation site](https://minimalstuff.github.io/ui/) (latest release), or the [`next` site](https://minimalstuff.github.io/ui/next/) built from `main`.

### Sidebar

`Sidebar` is a navigation column whose content is yours, with optional `header` and `footer`. `SidebarProvider` holds its state and `SidebarToggle` shows and hides it from anywhere inside the provider. From the `overlayBelow` breakpoint up (`md`, 768 px, by default) it is a sticky column of the page, so put it in a flex row next to `<main>`, and your app holds and stores `isOpen`. Below it, the same content opens over the page as a modal drawer that starts closed and closes on a link click, on Escape and on a click outside.

```tsx
<SidebarProvider isOpen={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
  <AppBar start={<SidebarToggle />} title="My app" />
  <div className="flex">
    <Sidebar label="Main" header={<Logo />} footer={<Account />}>
      <a href="/tunnels">Tunnels</a>
    </Sidebar>
    <main className="min-w-0 flex-1">…</main>
  </div>
</SidebarProvider>
```

On a small screen the content only exists while the drawer is open, so keep what must survive a close (expanded groups, search text) in your own state, and call `useSidebar().close` from the navigation itself: an effect inside the sidebar would run as the drawer opens. Outside it, `close` keeps its identity, so it can be an effect dependency. A server cannot know the width: there, the content renders in the hidden column and unmounts on hydration.

Fill it with `SidebarLink`, `SidebarButton`, `SidebarMenu` (an account menu, say) and `SidebarSection`, or with your own content:

```tsx
<Sidebar label="Main" collapsed="icons" footer={<SidebarMenu icon="i-mdi-account" label="Account">…</SidebarMenu>}>
  <SidebarSection title="Projects">
    <SidebarLink href="/tunnels" icon="i-mdi-pipe" aria-current="page">
      Tunnels
    </SidebarLink>
  </SidebarSection>
</Sidebar>
```

`collapsed` says what closing the column leaves: nothing (`'hidden'`, the default), a strip of icons with their labels in tooltips (`'icons'`), or the items of a `NavRail` (`'rail'`). A hidden column stays mounted and inert, and focus that was inside moves to the toggle. A narrowed one keeps your entries and their focus; your own content is clipped there but stays focusable, so hide or adapt what you can focus in it with `useSidebar().isCollapsed`. Pass `onWidthChange` to let users resize it, and store the width. `useSidebar()` gives `toggle`, `close` (the drawer only), `isOverlay`, `isCollapsed` and `collapsedMode`. Keyboard shortcuts are up to your app.

## Why

- **Purpose:** one set of components shared by its author's apps, so each app does not rebuild its own dialogs, menus, comboboxes, toasts and form fields, nor their keyboard and screen-reader behaviour.
- **Users:** those apps first, React 19 projects styled with UnoCSS or Tailwind. It is public and follows semantic versioning; every user-visible change is described in the [CHANGELOG](CHANGELOG.md).
- **Stakes:** a regression reaches every app on its next upgrade, so behaviour is covered by unit tests and by browser tests that run every component in a real browser, in light and dark mode.
- **Priorities:** accessibility (WCAG 2.2 AA: keyboard use, focus, names, screen readers) comes before features. A component that cannot be made accessible is not added.
- **Hard constraints:**
  - Colours, borders and spacing are shared by every component: they change for all of them at once or not at all, so the components stay visually consistent with each other.
  - Apps can restyle components (`className` props, and `unstyled` and `radius` on most of them), and component styles never depend on stylesheet load order.
- **Non-goals:** changing a component's structure from the outside (an app that needs another structure uses `unstyled` or its own component), other frameworks than React, React Native.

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

The `@minimalstuff/ui/style.css` import is required for styles and icons to render. Load it before your app's own stylesheet, so your classes and tokens win over the library's (see [Theme](#theme)).

### Icons: a class or an element

Every prop that takes an `icon` (`Button` `startIcon` and `endIcon`, `IconButton`, `Alert`, `Notice`, the nav entries, `Tabs`, `Chip`...) accepts an icon class (`"i-mdi-home"`) or an element, typically an inline `<svg>`. The library hides it from assistive tech and sizes it like a class (`ms-icon-size-*`), so an element needs no wrapper and no `aria-hidden`. This is how to use the library without UnoCSS or Tailwind icons: pass the SVGs of the icon set you already use.

```tsx
<Button startIcon={<svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill="currentColor" /></svg>}>Home</Button>
```

### Choose a button variant

| Variant | Role |
| --- | --- |
| `solid` (the default of `Button`) | The primary action, one per view or dialog |
| `subtle` | Secondary actions, Cancel included |
| `outline` | Actions on a tinted surface (`Alert`, `Notice`), and toggle buttons (`pressed`) |
| `ghost` | Repeated or dense controls: toolbar, list row, header |

### Use it with Tailwind v4

`style.css` ships its reset (`margin: 0; padding: 0` on every element) outside any CSS layer. Tailwind v4 puts its utilities in `@layer utilities`, and unlayered styles beat layered ones: with a plain import, `mt-8` computes to `0px`. Put the library in its own layer, declared between `base` and `components`, and drop the JavaScript imports of its stylesheets:

```css
@layer theme, base, minimalstuff, components, utilities;
@import 'tailwindcss';
@import '@minimalstuff/ui/style.css' layer(minimalstuff);
@import '@minimalstuff/ui/derive.css' layer(minimalstuff);
```

Your utilities then beat the library's styles, and the library's reset still comes after Tailwind's preflight: set the page font on `body`, not `html`. The same applies to UnoCSS with `outputToCssLayers`; with its default (`false`), the load order above is enough. See [Load order](docs/theming.md#load-order).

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

Only the first mounted `Toaster` renders. Toasts sit above `Modal` and `Drawer`. `toast.loading()` shows a spinner; replace it in place with `toast.success(message, { id })` or another tone, using the id it returned. Warning, error and loading toasts, and toasts with an action, stay until dismissed, because a Modal's focus trap keeps toasts out of keyboard reach. Press F8 to jump to the toasts and F8 again to return to where you were; Escape closes the focused toast. F8 does nothing while a Modal or Drawer is open. Move the stack with the `--ms-toast-offset-bottom` and `--ms-toast-offset-top` CSS custom properties (default: 1rem plus the safe-area inset).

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

### Theme

A project gives the library its look with CSS custom properties (tokens) set in a stylesheet of its own. Without one, the library keeps its stock look. The full guide is [docs/theming.md](docs/theming.md); the Theme tokens page of the docs site lists every token and component hook. Moving an app from v5? Follow [docs/migration_v6.md](docs/migration_v6.md).

**Write sources on `:root`, never resolved tokens.** A colour exists in three forms: `--ms-light-color-primary` and `--ms-dark-color-primary` are the sources a theme writes, and `--ms-color-primary` is the resolved token the components read, which the library points at the light or the dark source. A resolved token set on `:root` beats that switch and applies to both modes. Set resolved tokens only on a local element (see below).

Load the stylesheets in this order, so your classes and tokens win:

```tsx
import '@minimalstuff/ui/style.css';
import '@minimalstuff/ui/derive.css';
import './app.css';
```

`derive.css` is optional (see below). Every class the library writes starts with `ms-`, and every variable with `--ms-`: do not name your own classes or variables that way (the logical margin utilities `ms-2` and `ms-auto` are fine, the library never defines them). Because the names no longer overlap, a class of yours passed through `className` beats the library's base styles.

A minimal theme sets the base colours, light and dark, in `app.css`. A base left out keeps its stock value.

```css
:root {
	--ms-light-color-primary: #0f766e;
	--ms-dark-color-primary: #14b8a6;
	--ms-light-color-on-primary: #ffffff;
	--ms-dark-color-on-primary: #042f2e;
	--ms-light-color-selected: #0f766e;
	--ms-dark-color-selected: #14b8a6;
	--ms-light-color-focus: #0d9488;
	--ms-dark-color-focus: #2dd4bf;
}
```

The 37 base colours are listed in [docs/theming.md](docs/theming.md#the-base-colours). Radius, borders, shadows, fonts, density, motion, effects and icons have tokens too, set the same way.

`derive.css` recomputes the colours derived from a base (hover and pressed states, tinted fills, text and border colours, muted text, the scrollbar) from your base colours, in both modes. Without it, a theme that changes a base keeps the stock hover, pressed and tint colours, so set those by hand. It needs relative colour syntax (Chrome 119, Safari 18, Firefox 128): older browsers keep the stock derived colours.

To theme part of the page, set resolved tokens on an element. With `derive.css`, add `data-ms-theme="primary"` (a space separated list of groups) so the colours derived from that token follow:

```html
<section class="promo" data-ms-theme="primary">…</section>
```

```css
.promo {
	--ms-color-primary: #7c3aed;
	--ms-color-on-primary: #ffffff;
}
```

A local token does not reach what the library portals out of the element (modals, menus, popovers, toasts, tooltips): see [docs/theming.md](docs/theming.md#theme-part-of-the-page).

Three more ways to change one component:

- **Component hooks** (`--ms-modal-width`, `--ms-kbd-bg`, `--ms-dialog-padding-x`...) are never declared: set them on `:root` or on one element.
- **Slots**: each styled element carries `data-ms-slot`, so `[data-ms-slot="modal-panel"]` targets it in CSS. Slot names are public API.
- **Provider defaults**: `UIProvider` takes `components`, the default props of a component type. A prop on the instance wins, and `className` props add up.

```tsx
import { UIProvider, type UIComponentDefaults } from '@minimalstuff/ui';

const UI_COMPONENTS = {
	Button: { size: 'sm' },
	Modal: { phoneLayout: 'sheet' },
} as const satisfies UIComponentDefaults;

<UIProvider components={UI_COMPONENTS}>…</UIProvider>;
```

Entries hold only primitive values (strings, numbers, booleans). The parts the library builds inside another component (the close button of a `Modal`) follow their parent's entry, not the one of their own type. `useButtonClassName(options)` is `buttonClassName` with the `Button` defaults applied, for a link styled as a button. The details are in [docs/theming.md](docs/theming.md#set-default-props-with-uiprovider).

An app that is only ever dark puts `class="dark"` on `<html>` by hand, calls neither `startThemeSync()` nor `THEME_INIT_SCRIPT`, and sets only the `--ms-dark-*` sources.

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

A tap or a click on the handle closes the sheet too, and `onClose` receives how the user closed it (`'escape'`, `'backdrop'`, `'close-button'`, `'handle'` or `'drag'`). Give the sheet an `aria-label` instead of a `title` to drop the header row. With `wideLayout="center"`, it stays a sheet below the `sm` breakpoint and becomes a window centered in the viewport from it up, with no handle and no drag, and bottom toasts stay at the bottom.

### Modals and drawers lock page scroll

While a `Modal` or `Drawer` is open, page scroll is locked on `<html>`. The scrollbar width this frees is compensated with right padding on `<html>`, so the page does not shift. That padding does not move `position: fixed` elements: anchor right-aligned ones with `right: var(--ms-scrollbar-compensation, 0px)`. Paint the page background on `<html>` or `<body>` rather than only on a wrapper element, or the padding shows the root's background as a strip on the right.

### Choose where focus goes when a modal or drawer closes

When a `Modal`, `ConfirmModal`, `Drawer` or `BottomSheet` closes, focus goes back to the element that opened it, else to `<main>`. When that element may be gone by then (the row a `ConfirmModal` deleted, a list the drawer emptied), pass `returnFocusRef` to `Drawer`, `BottomSheet`, `Modal` or `ConfirmModal`: focus goes there first, in one move. The element must be focusable (`tabIndex={-1}` on a heading or container).

```tsx
const listHeadingRef = useRef<HTMLHeadingElement>(null)

<h2 ref={listHeadingRef} tabIndex={-1}>Corrections</h2>
…
ConfirmModal.call({ title: 'Delete this correction?', returnFocusRef: listHeadingRef })
```

### Touch targets

Controls keep their compact size unless you opt in. Set `--ms-control-min-height` and every styled control grows to at least that height: `Button`, `IconButton` (width too, so it stays square), `Input`, `Select`, `Combobox`, `MultiCombobox`, the tabs of `Tabs`, `Chip`, the options of `SegmentedControl`, and so `SplitButton` and `CopyButton`, which are built from them. Components with `unstyled` do not read it. `Textarea`, `Checkbox`, `RadioOptions`, `Switch`, `Badge` and `Kbd` are left out.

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

### Navigation rail

`NavRail` is the sibling of `TabBar` for wide screens: a column of the same items, with a `header` (typically a logo) on top and a `footer` list pinned to the bottom. `NavRailLink` and `NavRailButton` take the same props as `TabBarLink` and `TabBarButton`. The rail is static: you give it its height, its position and decide when it shows.

```tsx
<NavRail
  aria-label="Main"
  className="sticky top-0 h-svh"
  header={<a href="/" aria-label="My app"><Logo /></a>}
  footer={
    <>
      <NavRailLink href="/settings" icon="i-mdi-cog">Settings</NavRailLink>
      <NavRailMenu avatar={<Avatar name={user.name} decorative size="xs" />} label="Account">
        <MenuItem onClick={openProfile}>Profile</MenuItem>
        <MenuItem onClick={signOut}>Sign out</MenuItem>
      </NavRailMenu>
    </>
  }
>
  <NavRailLink href="/" icon="i-mdi-home" aria-current="page">Home</NavRailLink>
  <NavRailButton icon="i-mdi-magnify" aria-expanded={isSearchOpen} onClick={toggleSearch}>Search</NavRailButton>
</NavRail>
```

`NavRailMenu` is the account or "More" menu of the rail: a list item holding a `Menu` whose trigger looks like a `NavRailButton`, with the same width, height and focus ring as the links. `label` names the button and `children` are the `MenuItem`s. It takes `icon` or `avatar`, `badge`, `className`, `radius` and `unstyled` like `NavRailButton`, and `side` (default `right`), `align` (default `end`) and `panelClassName` like `Menu`. Do not pass a `NavRailButton` as the `trigger` of a `Menu` or `Popover`: it renders its own `<li>`.

## Why

- **Purpose**: the components shared by my own apps, so each app stops re-implementing accessible dialogs, menus, fields and toasts.
- **Users**: about fifteen apps of mine (Vite SPAs, AdonisJS + Inertia, TanStack Start), several with SSR. Anyone else may use it, but their needs do not drive the roadmap.
- **Stakes**: an upgrade must not silently break a consumer (behaviour, SSR, dark mode), and an app must only pay for the components it imports.
- **Non-goals**: being a general-purpose design system, supporting React before 19 or CommonJS.
- **Hard constraints**: React 19, ESM only, UnoCSS (presetWind4) with one stylesheet, SSR-safe imports (no DOM access at module load), WCAG 2.2 AA behaviour (focus, keyboard, ARIA). A project gives the library its visual identity through tokens (colours, radius, density, motion, icons), and the stock theme stays the default look.

## Develop

```bash
pnpm install
pnpm run docs
```

`pnpm run docs` serves the documentation site on port 6007, or on `DOCS_PORT` when set (devslot sets it per checkout; `pnpm docs`, without `run`, is a command of pnpm itself). Its pages follow [these rules](docs/rules.md).

Before pushing, run what CI runs (see [`ci.yml`](.github/workflows/ci.yml)):

```bash
pnpm verify
```

`pnpm test:browser` runs the `*.browser.test.tsx` files (light and dark, reduced motion, axe as an error) in a real browser. It needs Playwright's Chromium once: `pnpm exec playwright install chromium`.

### Browser tests that fail to load

A browser run sometimes fails on a file that passes alone (`Failed to fetch dynamically imported module`, `The iframe "..." did not become ready`, `Failed to connect to the browser session`). Run in diagnostic mode until it happens again:

```bash
MS_BROWSER_DIAG=$PWD/.diag pnpm test:browser
```

The variable works with every browser run (`pnpm test:derive:chromium`, `pnpm style:check:fast`, `pnpm verify`) and writes into that folder:

- `vite-server.log`: one line per test server started, then what it saw go wrong (error responses, requests closed before their end or longer than 10 s) and its reload and update messages. Lines add up from one run to the next.
- one Chrome network log per Chromium browser (`browser-light.json`, `derive-chromium.json`…), tens of megabytes each for a full run. WebKit writes none.

A run overwrites the network logs of the browsers it starts: after a failure, move the folder aside before running anything again. List the requests to the test server that ended on a network error with:

```bash
node scripts/read_net_log_errors.ts .diag/*.json
```

Then compare their date and code with the failing file in the test output and with `vite-server.log`.

To change the library from a project that uses it, see [docs/developing_from_a_consumer.md](docs/developing_from_a_consumer.md).

Releases follow [docs/releasing.md](docs/releasing.md). Changes are listed in the [CHANGELOG](CHANGELOG.md).

## Report a bug

Open an issue on [GitHub Issues](https://github.com/minimalstuff/ui/issues).

## License

[MIT](LICENSE)
