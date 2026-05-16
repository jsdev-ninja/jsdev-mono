<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.

<!--VITE PLUS END-->

## Repository Overview

`jsdev-mono` is a pnpm + Vite+ monorepo. Workspace layout (`pnpm-workspace.yaml`):

- `apps/*` — runnable applications. Currently only `apps/task-flow`.
- `packages/*` — shared libraries. Empty today; create here for code shared across apps.
- `tools/*` — internal dev/build tooling. Empty today.

Top-level config:

- `package.json` — root scripts: `ready` (full check + test + build), `dev` (parallel dev across workspaces), `prepare` (`vp config`).
- `vite.config.ts` — root Vite+ config. Enables type-aware lint + type checking, run-cache, and a pre-commit `staged` hook that runs `vp check --fix` on changed files.
- `tsconfig.json` — minimal root TS config; each app/package owns its real configs.
- `pnpm-workspace.yaml` — declares a pnpm **catalog** for shared versions (`@types/node`, `typescript`, `vite`, `vitest`, `vite-plus`). Packages reference these via `"catalog:"`. **When bumping `vite`/`vitest`/`vite-plus`, edit the catalog — don't pin per-package versions.**
- `.vite-hooks/pre-commit` — runs `vp staged` (auto-format/lint changed files) before each commit.
- `.claude/launch.json` — debug config that launches `task-flow` via `vp dev` on port 3010.
- Runtime: Node `>=22.12.0`, pnpm `11.1.1`.

## Workflows

Always run via `vp` (the Vite+ CLI), not raw `pnpm`/`vite`/`vitest`:

| Goal | Command |
| --- | --- |
| Install / sync deps | `vp install` |
| Run all dev servers in parallel | `vp run -r --parallel dev` (or root `dev` script) |
| Format + lint + type-check (with autofix where safe) | `vp check` / `vp check --fix` |
| Run all tests across workspaces | `vp run -r test` (or `vp test` in a package) |
| Build everything | `vp run -r build` |
| Full pre-merge gate | `vp run ready` (root: `vp check && vp run -r test && vp run -r build`) |
| Run a script in one package | `vp run --filter <pkg> <script>` |

The pre-commit hook only normalizes staged files — it does **not** run tests or build. Run `vp run ready` before pushing anything non-trivial.

## Apps

### `apps/task-flow`

A single-user, localStorage-backed Kanban board. React 19 + TypeScript + Vite, with the **React Compiler** enabled via `@vitejs/plugin-react` + `@rolldown/plugin-babel` (see `apps/task-flow/vite.config.ts`). Dev server: `http://localhost:3010`.

Build script is `tsc -b && vp build` — TypeScript project references are checked separately from the bundler. Don't drop the `tsc -b` step.

#### Architecture

Flat `src/` layout. Each interactive piece is split into a **component** + a **hook** that owns its local state and event handlers:

- `App.tsx` — composes `Sidebar` + `Board`, owns the top-level `projects`/`activeProjectId` state via `useProjects`.
- `Sidebar.tsx` / `useSidebar.ts` — project list, create/rename/delete projects.
- `Board.tsx` — renders the three columns from `COLUMNS` and threads `BoardActions` down.
- `Column.tsx` / `useColumn.ts` — per-column rendering, drag-over highlight, sort order.
- `Card.tsx` / `useCard.ts` — card display + inline edit + delete + drag source.
- `AddCard.tsx` / `useAddCard.ts` — collapsed "+ Add a card" button that expands to a form.
- `useBoard.ts` — exposes `BoardActions` (`addCard`, `updateCard`, `deleteCard`, `moveCard`) bound to a `projectId`; mutates the shared `projects` state.
- `useProjects.ts` — top-level project CRUD; persists to localStorage via `storage.ts` on every change.
- `useDragDrop.ts` — `useDragDrop(columnId, onDrop)` + `buildDragStart(cardId)` helper. Uses native HTML5 DnD with `text/plain` payload.
- `storage.ts` — `localStorage` keys (`taskflow-projects`, `taskflow-active-project`), strict runtime validation when parsing, and a `migrateIfNeeded` step that upgrades the legacy `taskflow-board` flat-card storage into the project-scoped shape.
- `types.ts` — `Project`, `Card`, `ColumnId`, and the `COLUMNS` constant (`todo` / `in-progress` / `done`).

State lives in `App` (via `useProjects`) and is passed down with `setProjects` so `useBoard` can mutate the active project's cards in place. There is no global store, context, or backend — everything is React state synced to `localStorage`.

#### Conventions to follow when editing `task-flow`

- **Component + hook pairing.** If a component grows non-trivial state or event logic, extract it into a `useX.ts` next to `X.tsx` and keep the component thin (rendering + prop wiring).
- **`function` declarations**, not arrow functions, for exported components, hooks, and module-scope helpers (matches the existing style across `src/`).
- **Named exports** for everything except `App` (which is the default export consumed by `main.tsx`).
- **Card mutation shape.** Pass partial updates as `Partial<Pick<Card, "title" | "description">>`; route them through `BoardActions.updateCard`. Don't add new mutation entry points outside `useBoard`.
- **IDs**: `crypto.randomUUID()`. Don't introduce `uuid`/`nanoid`.
- **Persistence**: any new persisted field needs (a) a key constant in `storage.ts`, (b) a `typeof`-guarded parser in the `load*` function, and (c) consideration of the legacy-migration path.
- **Styling**: one `.css` file per component, imported from the component file. Plain CSS — no CSS-in-JS, Tailwind, or preprocessors.
- **No new runtime deps** without a clear reason; React + react-dom are the only ones today.
- **React 19 + React Compiler is on.** Avoid hand-rolled `useMemo`/`useCallback` unless profiling shows you need them; the compiler memoizes. The existing `useMemo` in `useColumn.ts` is the only one in the codebase, kept because the sort would otherwise reshuffle on every render.

#### Lint surface

`apps/task-flow/vite.config.ts` configures Oxlint with `oxc`, `typescript`, `unicorn`, and `react` plugins, `typeAware: true`, `typeCheck: true`, and an explicit per-rule override block (errors on `no-unused-vars`, `typescript/no-explicit-any`, `react/rules-of-hooks`, etc.). Don't silence these wholesale — fix the offending code. The matching `tsconfig.app.json` enables `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, and `erasableSyntaxOnly`, so type-only imports must use `import type`.

## Testing

`vp test` (Vitest) is wired through Vite+ but **no test files exist yet**. When you add the first one, colocate it next to the source (`Foo.tsx` + `Foo.test.tsx`) and rely on the workspace `vp run -r test` to pick it up. Don't introduce Jest or a parallel test runner.

## Git

Trunk is `main`. Feature work goes on a branch — for this assistant, the branch is provided in the task brief. Commit messages in history are terse (`init`, `fix`); when you commit, prefer a one-line subject that says what changed and why, but don't reformat the existing history.
