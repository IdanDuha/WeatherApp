# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Location

The actual project lives in the `weather-app/` subdirectory, not the repo root. All `npm` commands must be run from inside `weather-app/`:

```powershell
cd weather-app
npm run dev
```

Running `npm` from the repo root fails with `ENOENT: no such file or directory, open '.../package.json'`.

## Commands

All commands run from `weather-app/`:

- `npm run dev` — Start Vite dev server (HMR enabled, defaults to `http://localhost:5173/`)
- `npm run build` — Production build to `dist/`
- `npm run preview` — Serve the production build locally
- `npm run lint` — Run ESLint over `**/*.{js,jsx}`

## Stack

- React 19 + Vite 8 (JSX, no TypeScript)
- ESLint flat config with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`
- `package.json` uses `"type": "module"` — all configs are ESM

## Architecture

Single-page weather UI with App.jsx as the **stateful parent** and all children as **prop-driven display components**. There is no router, no data fetching, and no shared state container — state is lifted to App.jsx and passed down.

### State ownership (App.jsx)

- `weather` — `{ city, temp, condition }`. `temp` is always stored in **Fahrenheit** internally regardless of the displayed unit.
- `unit` — `'F'` or `'C'`. Display-only; never mutate `temp` when toggling.

### Unit conversion pattern

Temperatures are stored as Fahrenheit numbers and converted to the current display unit **inside each consuming component**, not in App.jsx. Both `CurrentWeather` and `Forcast` receive `unit` as a prop and apply:

```js
unit === 'C' ? Math.round((temp - 32) * 5 / 9) : temp
```

When adding any new temperature-displaying component, keep this invariant: store F, convert on render. Do not introduce a parallel Celsius branch in state.

### SearchBar data flow

SearchBar receives `city` and `setCity` from App. It keeps a **local** `input` state (the controlled input value) and only calls `setCity(input)` when the Search button is clicked. This is intentional — typing should not re-render the rest of the tree on every keystroke.

### Component layout

- `src/main.jsx` — React root, mounts `<App />` into `#root`
- `src/App.jsx` — State owner, lays out Header / SearchBar / unit toggle / CurrentWeather / Forcast
- `src/Header.jsx` — sits at `src/` root, not under `Components/` (historical; do not "fix" by moving it without checking the import path in App.jsx)
- `src/Components/` — `SearchBar.jsx`, `CurrentWeather.jsx`, `Forcast.jsx` (note the spelling — `Forcast`, not `Forecast`; the filename, component name, and CSS class all use this spelling consistently)

### Mock data

`Forcast.jsx` currently hardcodes its `days` array internally. The component does **not** receive forecast data via props yet — only the `unit`. If wiring up a real API, move the data into App.jsx state and pass it down (matching the existing `weather`/`unit` pattern) rather than fetching inside the child.
