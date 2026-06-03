# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server with HMR
npm run build     # type-check then bundle for production (tsc && vite build)
npm run preview   # serve the production build locally
```

Node version is managed via [mise](https://mise.jdx.dev/) (`mise.toml` pins `node = "latest"`).

## Architecture

This is a **Vite + React + TypeScript** SPA. The entry point is `src/main.jsx`, which mounts `<App />` into `<div id="root">` in `index.html` via `ReactDOM.createRoot`.

Current source files:
- `src/main.jsx` — React entry point, renders `<App />` inside `<React.StrictMode>`
- `src/App.tsx` — root React component; handles expression input, evaluation, and rendering
- `src/useHistory.ts` — `useHistory` hook; owns history state, localStorage persistence, and the 10-entry cap; exports `HistoryEntry` type
- `src/style.css` — global styles
- `src/vite-env.d.ts` — Vite client type declarations

There is no test runner or linter configured yet.

## App Behavior
This application is designed to be a basic calculator that allows users to input digits and operators, compute, and see the resulting computed value.

Inputs are buttons showing the following content: 
* Basic number grid showing numbers: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.
* Standard operators: +, -, *, /
* Complex operators: ^ (exponent), "(" (open parenthesis), and ")" (closed parenthesis)
* Additional buttons: "." (Decimal), "Enter" (Submit), "Clear" (resets expression, result, and error)

Users will use the buttons to create mathematical expressions. On click of the "Enter" button, the expression will be evaluated and the result will be stored. 

Click history will be stored in local storage. A list of the 10 most recent calculations will be visible to users.

Additional notes:
* Computed fractional results should be rounded and truncated to 8 decimal places before storing.
* Displayed results should be rounded and truncated to 3 decimal places.