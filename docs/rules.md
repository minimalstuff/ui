# Business rules

The rules of the component documentation. A change to one of them is made here, in the same commit as the code.

- Every exported visual component has a `*.docs.tsx` and a `*.states.ts`; verification fails without them. The exports that draw no element of their own (`ClientOnly`, `ModalFooter`, `ModalProvider`, `SidebarProvider`, `ToastProvider`, `UIProvider`) are listed with their reason in `state_manifests.test.ts` and documented in the README.
- A component page always renders the real component with the real stylesheet, never an imitation.
- The accessibility panel says what it measures and what it does not. It shows no conformance badge.
- Behaviour tests live in `*.browser.test.tsx`; there are no story files.
- The style check and the style snapshot cover the `*.browser.test.tsx` files for every component: a new test is looked at without being declared anywhere.
- A public prop has a JSDoc: it is the description the docs show.
- The pages that are not component pages (Overview, Changelog, Theme tokens, Theme generator, Principles) are drawn from the sources: the Overview from the components themselves, the Changelog from `CHANGELOG.md`, the tokens from the token manifest, the Principles from the "Why" section of the README. Change the source, not the page.
- The search (Ctrl K) finds pages, components, props, tokens and changelog entries; a new kind of page adds its entries to the search index.
- A pair of colours that a component draws one on the other is measured in the contrast tests of the default theme and of the example themes (`default_theme_contrast.test.ts`, `measure_theme_contrast.ts`).
