# AGENTS.md — Grind App

> **For AI agents only.** Read this entire file before writing any code. This is the authoritative source of truth for architecture, conventions, and decisions.

---

## 🎯 Purpose

This file exists so AI coding agents can:
- Understand the full project in one read
- Generate consistent, production-ready code without extra prompting
- Avoid common architectural mistakes specific to this codebase
- Minimize back-and-forth by having all conventions defined here

**Always read this file first. Never guess conventions. Never invent patterns not described here.**

---

## 📦 Project Overview

| Property | Value |
|---|---|
| **App Name** | Grind App |
| **Purpose** | Personal gym workout tracker + AI coaching assistant |
| **Framework** | React 19 + Vite 8 |
| **Routing** | React Router DOM v7 — uses `HashRouter` (not `BrowserRouter`) |
| **State** | Redux Toolkit (`@reduxjs/toolkit` + `react-redux`) |
| **Persistence** | `localStorage` via `src/utils/storage.js` — no backend/database |
| **Charts** | Chart.js v4 + `react-chartjs-2` |
| **AI Coach** | Anthropic Claude API called directly from browser via `src/services/claudeService.js` |
| **Styling** | Vanilla CSS — global design tokens via CSS variables in `src/index.css` |
| **Build** | `npm run dev` (Vite dev server) / `npm run build` |
| **Linting** | ESLint 9 with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` |

**There is no backend, no database, no authentication system.** All data lives in `localStorage`.

---

## 🧱 Folder Structure

```
src/
├── App.jsx                  # Root: Provider + HashRouter + lazy routes
├── main.jsx                 # ReactDOM.createRoot entry
├── index.css                # Global CSS variables (design tokens) + base styles
├── App.css                  # App-level layout styles
│
├── pages/                   # One file per route — NO business logic here
│   ├── DashboardPage.jsx
│   ├── LogPage.jsx
│   ├── ProgressPage.jsx
│   ├── AiCoachPage.jsx
│   ├── HistoryPage.jsx
│   └── SettingsPage.jsx
│
├── components/
│   ├── layout/              # App shell, nav, structural wrappers
│   ├── common/              # Reusable UI: Toast, buttons, modals, inputs
│   └── charts/              # Chart.js wrapper components
│
├── store/
│   ├── index.js             # configureStore — exports default store
│   ├── logsSlice.js         # Workout log entries + localStorage sync
│   └── uiSlice.js           # Toast notification state
│
├── services/
│   └── claudeService.js     # All Anthropic API logic (buildSystemPrompt + callClaude)
│
├── utils/
│   ├── storage.js           # localStorage CRUD: logs + API key
│   └── stats.js             # Pure functions: streak, phase, derivedStats, formatDate
│
└── hooks/
    └── useAppStats.js       # Custom hooks that combine selectors + utils
```

**Rules:**
- Pages are route containers only — they compose components, dispatch actions, read state
- Business logic (calculations, formatting) belongs in `utils/`
- API calls belong exclusively in `services/`
- Do NOT create new top-level `src/` folders without strong justification

---

## ⚙️ Coding Standards

### Naming
- **Files/Folders**: `camelCase.jsx` for components, `camelCase.js` for utilities/slices
- **Components**: `PascalCase` function names matching filename (`LogPage`, `AppShell`)
- **Hooks**: `use` prefix (`useAppStats`)
- **Redux slices**: `camelCase` slice name + `Slice` suffix (`logsSlice.js`)
- **Slice actions**: `camelCase` verb phrases (`addOrUpdateLog`, `showToast`)
- **CSS classes**: `kebab-case` (e.g., `.card-header`, `.stat-value`)
- **CSS variables**: `--kebab-case` (e.g., `--text3`, `--accent`)
- **Constants**: `SCREAMING_SNAKE_CASE` for module-level keys (`LOGS_KEY`, `API_KEY`)
- **Environment variables**: `VITE_` prefix (Vite convention)

### Code Style
- Use ES modules (`import`/`export`) — project type is `"module"` in `package.json`
- Prefer `function` declarations for components and slice reducers; arrow functions for small callbacks
- All pages use `lazy()` + `<Suspense>` — new pages must follow this pattern in `App.jsx`
- Use `import.meta.env.VITE_*` for all environment variables — never hardcode API URLs or keys
- Destructure props and state at the top of components
- Keep components under 200 lines; extract sub-components if they grow

### React Specifics
- React 19 — avoid deprecated patterns (no `defaultProps`, no `componentDidMount`)
- Functional components only — no class components
- Hooks: `useSelector`, `useDispatch` from `react-redux`; custom hooks in `src/hooks/`
- `key` props must be stable and unique (use `date` field for log entries, not array index)

---

## 🔁 State Management Rules

### Redux Store Shape
```js
{
  logs: {
    entries: [ /* array of workout log objects, newest first */ ]
  },
  ui: {
    toastMessage: '',
    toastVisible: false
  }
}
```

### Log Entry Shape
```js
{
  date: 'YYYY-MM-DD',       // string, primary key
  muscles: ['chest', ...],  // string[]
  pushups: 0,               // number
  pullups: 0,               // number
  cardio: 0,                // number (minutes)
  plank: 0,                 // number (seconds)
  weight: null,             // number | null (kg)
  energy: 5,                // number 1–10
  sleep: 7,                 // number (hours)
  water: 2,                 // number (litres)
  diet: '',                 // string (free text)
  cheat: false,             // boolean
  notes: '',                // string (free text)
  aiAnalysis: ''            // string | undefined — set after Claude response
}
```

### Rules
- **Always use Redux for shared state.** No prop drilling beyond 1 level.
- **All slice reducers must call `saveLogs()` after mutating `entries`** — this keeps localStorage in sync.
- Never access `localStorage` directly in components or pages — use `utils/storage.js` functions.
- Use the `showToast(message)` thunk from `uiSlice.js` for all user notifications — never use `alert()`.
- Do not use React `useState` for data that needs to persist across page navigations.
- New slices must be registered in `src/store/index.js`.
- Do not use `createAsyncThunk` unless adding genuinely async Redux state; prefer `async/await` in event handlers and dispatch after resolution.

---

## 🌐 API Handling Rules

### Claude API
- **All Anthropic API logic lives exclusively in `src/services/claudeService.js`.**
- The API key is stored in `localStorage` via `getApiKey()` / `setApiKey()` from `utils/storage.js`.
- API URL and model are read from `import.meta.env.VITE_ANTHROPIC_API_URL` and `VITE_ANTHROPIC_MODEL`.
- The `buildSystemPrompt(logs)` function constructs context from the full logs array — call it fresh each time before `callClaude()`.
- `callClaude(userMsg, systemPrompt)` returns a `Promise<string>` — always wrap in `try/catch` in the calling component.
- Never expose the Claude API key in UI, logs, or error messages.

### Adding New API Integrations
- Create a new file under `src/services/` (e.g., `openaiService.js`)
- Export named async functions (no default exports for services)
- Read config from `import.meta.env.VITE_*`
- Never import service functions inside slices — call them in components/pages and dispatch results

---

## 🧩 Component / Module Guidelines

### Pages (`src/pages/`)
- Are the single source of route-level composition
- Read from Redux store via `useSelector`
- Dispatch actions via `useDispatch`
- Contain minimal JSX — delegate visual sections to components
- Do NOT contain raw `localStorage` calls or raw `fetch` calls

### Components (`src/components/`)
- `layout/`: Structural shells (AppShell, nav bar, sidebar) — rarely modified
- `common/`: Stateless or lightly-stateful UI primitives (Toast, Modal, Button variants)
- `charts/`: Thin wrappers over `react-chartjs-2` — accept data as props, no Redux access inside

### Utils (`src/utils/`)
- **Pure functions only** — no side effects except `storage.js` (which is intentionally I/O)
- `stats.js`: Calculation and formatting helpers — import anywhere freely
- `storage.js`: The ONLY file allowed to read/write `localStorage`

### Hooks (`src/hooks/`)
- Use for logic that combines multiple `useSelector` calls or pairs selectors with `useMemo`/`useCallback`
- Keep hooks focused — one concern per hook

---

## 🚫 Anti-Patterns

| ❌ Don't | ✅ Do Instead |
|---|---|
| Use `BrowserRouter` | Use `HashRouter` (already configured) |
| Call `localStorage` directly in components | Use `utils/storage.js` functions |
| Put fetch/API calls inside Redux slices | Call APIs in components/pages; dispatch results |
| Use `alert()` or `console.error` for user feedback | Dispatch `showToast(message)` |
| Import from `../../utils/storage` using wrong relative depth | Verify depth from the calling file's location |
| Use array index as `key` for log entries | Use `entry.date` as the key |
| Create components > 200 lines | Split into sub-components |
| Hardcode API URLs, model names, or keys in source | Use `import.meta.env.VITE_*` |
| Add state with `useState` for data that persists across routes | Add to Redux store |
| Use `console.log` in committed code | Remove before commit |
| Use default exports for service files | Use named exports |

---

## 🧠 Agent Instructions (CRITICAL)

### Before Writing Any Code
1. Read the existing file you are modifying — understand its full structure
2. Identify which layer the new code belongs to: page / component / util / service / slice
3. Check if a similar utility already exists in `utils/stats.js` or `utils/storage.js`
4. Verify import paths using relative depth from the target file's location
5. Match the existing naming conventions exactly

### Adding a New Page
1. Create `src/pages/NewPage.jsx` as a functional component
2. Add a `lazy()` import in `App.jsx` following the existing pattern
3. Add a `<Route>` inside `<PageContent>` in `App.jsx`
4. Add navigation link in the layout component (check `src/components/layout/`)

### Adding a New Redux Slice
1. Create `src/store/newSlice.js` following `logsSlice.js` structure
2. If slice manages persisted data, import helpers from `utils/storage.js`
3. Register reducer in `src/store/index.js`
4. Export actions as named exports, reducer as default

### Adding a Log Field
1. Update the Log Entry shape in the slice initial state (if needed)
2. Update `LogPage.jsx` form to include the new field
3. Update `utils/stats.js` `derivedStats()` if it's a metric
4. Update `claudeService.js` `buildSystemPrompt()` if it should be included in AI context

### Modifying Existing Code
- Never remove existing exports — other files may depend on them
- Never rename slice actions without updating all dispatch call sites
- Never change the `LOGS_KEY` constant in `storage.js` — it will break existing user data

---

## ⚡ Performance Guidelines

- Pages are already code-split via `React.lazy()` — maintain this for every new page
- Memoize expensive selectors with `useMemo` when computing derived values from `entries`
- In `charts/`, register only required Chart.js components (tree-shakeable) — do not import `Chart` globally
- Avoid re-renders: use `useSelector` with minimal, targeted selectors
- Do not call `derivedStats(entries)` on every render in multiple components — compute once in a hook or memoize

---

## 🧪 Testing Guidelines

- No test framework is currently configured
- When adding tests, use **Vitest** (native to Vite ecosystem) — do not add Jest
- Unit test targets: `utils/stats.js` functions and `utils/storage.js` (with mocked `localStorage`)
- Integration test targets: slice reducers in `store/logsSlice.js`
- Do not write tests for UI components unless explicitly requested

---

## 🔐 Environment Variables Handling

| Variable | Purpose | Used In |
|---|---|---|
| `VITE_ANTHROPIC_API_URL` | Anthropic API endpoint URL | `claudeService.js` |
| `VITE_ANTHROPIC_MODEL` | Claude model name (e.g. `claude-3-5-haiku-20241022`) | `claudeService.js` |

- `.env.development` — values for local dev
- `.env.production` — values for production build
- **Never** commit real API keys — the actual Claude API key is stored by the user at runtime in `localStorage` via the Settings page
- Always access env vars via `import.meta.env.VITE_*` — never `process.env`
- New env vars must be added to both `.env.development` and `.env.production`

---

## 🚀 Output Expectations for AI Agents

- **Complete file content when required** — no `// ... rest of code` placeholders
- Always use correct relative import paths — depth varies by file location:
  - `pages/` → `../utils/`, `../store/`, `../services/`, `../components/`
  - `components/charts/` → `../../utils/`, `../../store/`
  - `store/` → `../utils/`
- Match existing code style exactly — indentation, quote style, spacing
- Do not add unused imports
- Do not add new `npm` packages without explicit instruction
- CSS: use existing CSS variables (`var(--accent)`, `var(--text3)`, etc.) — do not add hardcoded hex colors

---

## 🧾 Example Task Behavior

### ✅ DO: Adding a new stat (e.g., plank timer)

```jsx
// 1. Already exists in log shape — skip step 1
// 2. Add to LogPage.jsx form
<input type="number" value={plank} onChange={e => setPlank(+e.target.value)} />

// 3. Already included in derivedStats() in utils/stats.js ✓
// 4. Already passed in claudeService.js buildSystemPrompt() data — add if not present
```

### ❌ DON'T: Calling localStorage from a page

```jsx
// WRONG — never do this in a page or component
const logs = JSON.parse(localStorage.getItem('grind_logs'));

// CORRECT — use the store or storage utility
const entries = useSelector(state => state.logs.entries);
```

### ✅ DO: Showing a success message

```jsx
import { showToast } from '../store/uiSlice';
dispatch(showToast('Workout saved!'));
```

### ❌ DON'T: Using alert()

```jsx
alert('Workout saved!'); // NEVER — always use showToast
```

### ✅ DO: Importing from utils in a slice

```jsx
// In store/logsSlice.js
import { loadLogs, saveLogs } from '../utils/storage';
```

### ❌ DON'T: Using wrong relative path

```jsx
// WRONG — this path is invalid from store/logsSlice.js
import { loadLogs } from '../../utils/storage';
```

---

## 🏁 Summary of Principles

1. **Single responsibility** — pages compose, utils compute, services fetch, slices manage state
2. **localStorage is abstracted** — always go through `utils/storage.js`
3. **Claude API is isolated** — always go through `services/claudeService.js`
4. **Toast over alert** — dispatch `showToast()` for all user-facing messages
5. **HashRouter is intentional** — do not change to BrowserRouter
6. **CSS variables first** — use design tokens from `index.css`, not hardcoded values
7. **Lazy load all pages** — maintain code splitting as the app grows
8. **No backend** — all persistence is localStorage, all AI is direct browser → Anthropic
9. **Verify import depths** — the most common bug is a wrong relative import path
10. **Read before writing** — always understand what exists before adding or changing code
