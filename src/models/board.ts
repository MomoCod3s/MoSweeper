export type Difficulty = "easy" | "medium" | "hard";

export type DifficultyConfig = {
  label: string;
  rows: number;
  cols: number;
  mines: number;
};

export type Cell = {
  row: number;
  col: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  adjacentMines: number;
};

export type Board = {
  difficulty: Difficulty;
  rows: number;
  cols: number;
  mineCount: number;
  cells: Cell[][];
};

export const DIFFICULTIES: Record<Difficulty, DifficultyConfig> = {
  easy: {
    label: "Easy",
    rows: 9,
    cols: 9,
    mines: 10,
  },
  medium: {
    label: "Medium",
    rows: 16,
    cols: 16,
    mines: 40,
  },
  hard: {
    label: "Hard",
    rows: 16,
    cols: 30,
    mines: 99,
  },
};

export function getDifficultyConfig(difficulty: Difficulty): DifficultyConfig {
  return DIFFICULTIES[difficulty];
}

export function createCell(row: number, col: number): Cell {
  return {
    row,
    col,
    isMine: false,
    isRevealed: false,
    isFlagged: false,
    adjacentMines: 0,
  };
}

export function createBlankBoard(difficulty: Difficulty = "easy"): Board {
  const config = getDifficultyConfig(difficulty);

  const cells = Array.from({ length: config.rows }, (_, row) =>
    Array.from({ length: config.cols }, (_, col) => createCell(row, col)),
  );

  return {
    difficulty,
    rows: config.rows,
    cols: config.cols,
    mineCount: config.mines,
    cells,
  };
}
