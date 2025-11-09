import { Coordinate, FruitGrid, createFruitCell } from "../../../entities/fruit";
import { GRID_SIZE } from "./config";
import { Match } from "./matching";

export const cloneGrid = (grid: FruitGrid): FruitGrid => grid.map((row) => row.map((cell) => ({ ...cell })));

export const createInitialGrid = (): FruitGrid =>
  Array.from({ length: GRID_SIZE }, (_, row) =>
    Array.from({ length: GRID_SIZE }, (_, col) => createFruitCell(row, col))
  );

export const swapCells = (grid: FruitGrid, a: Coordinate, b: Coordinate): FruitGrid => {
  const nextGrid = cloneGrid(grid);
  const temp = nextGrid[a.row][a.col].fruit;
  nextGrid[a.row][a.col].fruit = nextGrid[b.row][b.col].fruit;
  nextGrid[b.row][b.col].fruit = temp;
  return nextGrid;
};

export const dropFruits = (grid: FruitGrid, matches: Match[]): { grid: FruitGrid; spawnedNewFruits: boolean } => {
  const nextGrid = cloneGrid(grid);
  const matchKeys = new Set(matches.map((match) => `${match.row}-${match.col}`));

  matchKeys.forEach((key) => {
    const [row, col] = key.split("-").map(Number);
    nextGrid[row][col].matched = true;
  });

  let spawnedNewFruits = false;

  for (let col = 0; col < GRID_SIZE; col++) {
    let empty = 0;

    for (let row = GRID_SIZE - 1; row >= 0; row--) {
      if (nextGrid[row][col].matched) {
        empty += 1;
      } else if (empty > 0) {
        const newRow = row + empty;
        nextGrid[newRow][col] = {
          ...nextGrid[row][col],
          matched: false,
          id: `${newRow}-${col}`,
        };
        nextGrid[row][col].matched = true;
      }
    }

    for (let row = 0; row < empty; row++) {
      spawnedNewFruits = true;
      nextGrid[row][col] = createFruitCell(row, col);
    }
  }

  matchKeys.forEach((key) => {
    const [row, col] = key.split("-").map(Number);
    nextGrid[row][col].matched = false;
  });

  return { grid: nextGrid, spawnedNewFruits };
};
