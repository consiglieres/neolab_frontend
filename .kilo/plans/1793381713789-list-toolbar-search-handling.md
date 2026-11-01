# Plan: Add internal search state handling to ListToolbar

## Goal
Make `ListToolbar` manage its own search input state while preserving the existing controlled API used by pages.

## Affected files
- `src/shared/ui/list-toolbar/list-toolbar.tsx`

## Design
- Keep props `searchPlaceholder`, `searchValue`, `onSearchChange`, `onSubmit`, `children`.
- Add internal state `query` initialized from `searchValue ?? ""`.
- Sync internal state when `searchValue` changes (controlled mode).
- `handleChange` updates internal state and forwards the event to `onSearchChange`.
- `handleSubmit` prevents default and forwards to `onSubmit`.
- Input uses `value={searchValue ?? query}` so controlled pages continue to work, while uncontrolled usage falls back to internal state.
- Keep `role="search"` form semantics.

## Validation
- `npm run lint` / typecheck if available.
- Manual check in `listSamples` and `listStudents` pages.
