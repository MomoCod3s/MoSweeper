# Minesweeper Project

This is the first TypeScript project scaffold for the Minesweeper app.

## Structure

- `index.html` is the app entry point.
- `src/models/board.ts` contains the board data model and difficulty settings.
- `src/ui/app.ts` renders the selected blank board.
- `styles/main.css` contains the page and grid styling.
- `docs/` is reserved for project notes and planning.

## Current Features

- Easy board: 9 rows, 9 columns, 10 mines.
- Medium board: 16 rows, 16 columns, 40 mines.
- Hard board: 16 rows, 30 columns, 99 mines.
- Difficulty selector that re-renders the blank grid.

## Run

Install dependencies once:

```sh
npm install
```

Start the local dev server:

```sh
npm run dev
```
