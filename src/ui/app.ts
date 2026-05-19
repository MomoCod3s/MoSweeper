import { createBlankBoard, type Board, type Difficulty } from "../models/board";

const boardElement = getRequiredElement<HTMLDivElement>("#board");
const difficultySelect = getRequiredElement<HTMLSelectElement>("#difficulty-select");
const rowsCount = getRequiredElement<HTMLElement>("#rows-count");
const colsCount = getRequiredElement<HTMLElement>("#cols-count");
const minesCount = getRequiredElement<HTMLElement>("#mines-count");

function getRequiredElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Missing required element: ${selector}`);
  }

  return element;
}

function isDifficulty(value: string): value is Difficulty {
  return value === "easy" || value === "medium" || value === "hard";
}

function renderBoard(board: Board): void {
  boardElement.innerHTML = "";
  boardElement.style.setProperty("--rows", board.rows.toString());
  boardElement.style.setProperty("--cols", board.cols.toString());

  rowsCount.textContent = board.rows.toString();
  colsCount.textContent = board.cols.toString();
  minesCount.textContent = board.mineCount.toString();

  const fragment = document.createDocumentFragment();

  board.cells.flat().forEach((cell) => {
    const button = document.createElement("button");
    button.className = "cell";
    button.type = "button";
    button.dataset.row = cell.row.toString();
    button.dataset.col = cell.col.toString();
    button.ariaLabel = `Hidden cell at row ${cell.row + 1}, column ${cell.col + 1}`;
    fragment.append(button);
  });

  boardElement.append(fragment);
}

function startGame(difficulty: Difficulty): void {
  const board = createBlankBoard(difficulty);
  renderBoard(board);
}

difficultySelect.addEventListener("change", (event) => {
  const selectedValue = (event.target as HTMLSelectElement).value;
  startGame(isDifficulty(selectedValue) ? selectedValue : "easy");
});

startGame(isDifficulty(difficultySelect.value) ? difficultySelect.value : "easy");
