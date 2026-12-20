# @minimalstuff/ui

React 19 component library published to npm, styled with UnoCSS (`presetWind4`, not Tailwind), documented in Storybook.

## Verify

- Full check, same as CI and the release hook: `pnpm verify`.
- `pnpm test` runs unit tests in happy-dom (`vitest.ci.config.ts`); one file or folder: `pnpm test src/components/<name>`.
- `pnpm test:stories` runs every story in Playwright Chromium; needs `pnpm exec playwright install chromium` once.
- `pnpm test:browser` runs the `*.browser.test.tsx` files (next to a component, or generic ones in `testing/`) in light and dark with axe as an error; helpers are in `testing/` (`#testing/*`). The style check and snapshot also run them.
- Run `pnpm build` whenever props reference another component's types: only the build runs `scripts/verify_bundled_types.ts`.
- The full `pnpm style:check` takes 30 to 50 minutes on bmax (4 cores) and 7 minutes on CI (8 shards): never run it locally. After changing component styles or tokens, push the branch and run the `Style check` workflow on it (`gh workflow run style_check.yml --ref <branch>`, `gh run watch`); `pnpm verify` runs only `pnpm style:check:fast`. One story file locally: `pnpm style:check -- <story path>`.
- `pnpm test:derive` runs the `derive.css` checks in Chromium and WebKit; `pnpm verify` runs the Chromium half.

## Conventions

- Load `typescript-conventions` and `react-conventions`.
- A new visual component takes a `radius?: Radius` prop (`#components/shared/radius`) and an `unstyled` prop that strips the library's styling, unless the shape is semantic (Switch track, radio dot): users need to restyle any component. Several existing components lack one or both; they are not a precedent.
- A new visual component or a redesign starts with HTML mockups (light and dark, states and variants), validated by the owner before any code, supporting non-visual parts (stores) included. They are drawn with the library's own tokens and shapes (so that what is approved can be built), and the work is done only after a side-by-side browser comparison with them, remaining gaps listed.
- A component takes its colours, shades and radii from `src/components/shared/` (`button_styles.ts`, `surface_tokens.ts`, `radius.ts`); one extracted from an app is re-aligned on them, never pasted with the app's classes.
- Releases are cut from `main`, so unfinished work stays off it: use a worktree branch. Release only when the owner asks.
- Every user-visible change adds one line under `## [Unreleased]` in the hand-written `CHANGELOG.md`, in the same change, in the consumer's terms (component, prop, what they observe); a breaking change says how to migrate. Refactors, tests, tooling, Storybook-only: nothing.
- Theme default values change only through the token manifest (`theme/`), for the whole contract at once, with a CHANGELOG line; never one component in isolation to meet a contrast ratio, which would break the visual consistency. ARIA, focus and behaviour fixes are fine.
- A new visual component ships its slot names (`shared/ui_slot.ts`), an `XDefaults` type, a states manifest (`<name>.states.ts`) and its main parts (`shared/main_parts.ts`): the checks fail without them.

## Gotchas

- Every class in a component starts with `ms-`, there is no `dark:` variant, and every style value comes from a token or a component hook (`theme/`). `scripts/verify_class_names.ts` (in `pnpm check`), `scripts/verify_style_tokens.ts` (in `pnpm build`) and `pnpm style:check` enforce it and explain each failure. Dark mode is a colour token switched under `.dark`, never a class.
- No media-query variants (`md:`, `motion-reduce:`…) in component classes: put base + variant in an `ms-*` shortcut in `uno.config.ts`. `scripts/verify_media_variants.ts` (in `pnpm check`) enforces it and explains why.
- A type shared across components must live in a types-only module (precedent: `tooltip/tooltip_position.ts`, `icon_button/icon_button_tooltip.ts`), imported via `#components/...` and re-exported by its component. Otherwise API Extractor bundles it twice (`X_2`) and the build fails. Never type a prop as `OtherProps['key']`.
- The barrels (`src/index.ts`, `src/components/index.ts`) keep relative paths for value exports: switching those to `#...` crashes API Extractor. Type-only `export type ... from '#components/...'` works.
- `.storybook/main.ts` is loaded by plain Node, so its subpath imports keep the `.ts` extension (`#storybook/channel.ts`).
