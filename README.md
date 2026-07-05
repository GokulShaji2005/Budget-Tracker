# The Ledger — Budget Tracker

A responsive budget management app built with React (Vite) and Tailwind CSS v4.
Track a monthly budget, allocate it across categories, and log expenses in a
ledger-book styled register — all persisted to your browser's localStorage.

## Features
- Set a monthly budget and allocate it across custom categories
- Add, edit, and delete expense entries (date, category, description, amount)
- Live dashboard: total budget, spent to date, remaining — with an
  "in the black / in the red" status stamp
- Per-category progress bars that shift from green to gold to rust as you
  approach or exceed the allocation
- Filter and sort the expense register by category, date, or amount
- Fully responsive, from mobile up to desktop
- Data persists locally in the browser (no backend required)

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Tech stack
- React 19 + Vite
- Tailwind CSS v4 (via @tailwindcss/postcss)
- lucide-react for icons

## Project structure

```
src/
  components/     UI components (forms, register, dashboard, header)
  context/        BudgetContext - global state + derived calculations
  utils/          formatting and localStorage helpers
```

## Customizing

- Default currency, starting budget, and starter categories live in
  src/utils/storage.js (DEFAULT_STATE).
- Colors, fonts, and the ledger visual language are defined in
  src/index.css under the @theme block.
