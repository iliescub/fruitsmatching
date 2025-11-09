import { FruitGrid } from "../../../entities/fruit";
import { GRID_SIZE } from "./config";

export type Match = {
  row: number;
  col: number;
  horizontal: number;
  vertical: number;
};

export const detectMatches = (grid: FruitGrid): Match[] => {
  const horizontalGroups: string[][] = [];
  const verticalGroups: string[][] = [];

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE - 2; col++) {
      const fruit = grid[row][col].fruit;
      if (fruit === grid[row][col + 1].fruit && fruit === grid[row][col + 2].fruit) {
        const group: string[] = [];
        let offset = col;
        while (offset < GRID_SIZE && grid[row][offset].fruit === fruit) {
          group.push(`${row}-${offset}`);
          offset += 1;
        }
        horizontalGroups.push(group);
        col = offset - 1;
      }
    }
  }

  for (let col = 0; col < GRID_SIZE; col++) {
    for (let row = 0; row < GRID_SIZE - 2; row++) {
      const fruit = grid[row][col].fruit;
      if (fruit === grid[row + 1][col].fruit && fruit === grid[row + 2][col].fruit) {
        const group: string[] = [];
        let offset = row;
        while (offset < GRID_SIZE && grid[offset][col].fruit === fruit) {
          group.push(`${offset}-${col}`);
          offset += 1;
        }
        verticalGroups.push(group);
        row = offset - 1;
      }
    }
  }

  const matchesMap = new Map<string, { horizontal: number; vertical: number }>();

  horizontalGroups.forEach((group) => {
    group.forEach((id) => {
      const entry = matchesMap.get(id) ?? { horizontal: 0, vertical: 0 };
      entry.horizontal = group.length;
      matchesMap.set(id, entry);
    });
  });

  verticalGroups.forEach((group) => {
    group.forEach((id) => {
      const entry = matchesMap.get(id) ?? { horizontal: 0, vertical: 0 };
      entry.vertical = group.length;
      matchesMap.set(id, entry);
    });
  });

  return Array.from(matchesMap.entries()).map(([id, sizes]) => {
    const [row, col] = id.split("-").map(Number);
    return { row, col, ...sizes };
  });
};
