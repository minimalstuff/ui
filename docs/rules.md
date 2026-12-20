# Business rules

The rules of the component documentation. A change to one of them is made here, in the same commit as the code.

While components are being moved from Storybook to the docs site, the first and fourth rules apply to the components already moved.

- Every exported visual component has a `*.docs.tsx` and a `*.states.ts`; verification fails without them.
- A component page always renders the real component with the real stylesheet, never an imitation.
- The accessibility panel says what it measures and what it does not. It shows no conformance badge.
- Behaviour tests live in `*.browser.test.tsx`; there are no story files.
- A public prop has a JSDoc: it is the description the docs show.
