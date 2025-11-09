import { FruitGrid } from "../../../entities/fruit";
import { Match } from "./matching";

export const calculateScore = (matches: Match[], grid: FruitGrid, activeCombo: number) => {
  if (matches.length === 0) {
    return { gainedScore: 0 };
  }

  let gainedScore = 0;
  const matchLookup = new Map<string, Match>();
  matches.forEach((match) => {
    matchLookup.set(`${match.row}-${match.col}`, match);
  });

  const scoredGroups = new Set<string>();

  matches.forEach((match) => {
    const hasHorizontal = match.horizontal >= 3;
    const hasVertical = match.vertical >= 3;

    if (hasHorizontal && hasVertical) {
      const crossKey = `cross-${match.row}-${match.col}`;
      if (!scoredGroups.has(crossKey)) {
        scoredGroups.add(crossKey);
        const total = match.horizontal + match.vertical - 1;
        gainedScore += total * 15;
      }
      return;
    }

    if (hasHorizontal) {
      const fruit = grid[match.row][match.col].fruit;
      let startCol = match.col;
      while (startCol > 0) {
        const neighborKey = `${match.row}-${startCol - 1}`;
        const neighbor = matchLookup.get(neighborKey);
        if (!neighbor || neighbor.horizontal < 3 || grid[match.row][startCol - 1].fruit !== fruit) {
          break;
        }
        startCol -= 1;
      }
      const horizontalKey = `h-${match.row}-${startCol}`;
      if (!scoredGroups.has(horizontalKey)) {
        scoredGroups.add(horizontalKey);
        gainedScore += match.horizontal * 10;
      }
      return;
    }

    if (hasVertical) {
      const fruit = grid[match.row][match.col].fruit;
      let startRow = match.row;
      while (startRow > 0) {
        const neighborKey = `${startRow - 1}-${match.col}`;
        const neighbor = matchLookup.get(neighborKey);
        if (!neighbor || neighbor.vertical < 3 || grid[startRow - 1][match.col].fruit !== fruit) {
          break;
        }
        startRow -= 1;
      }
      const verticalKey = `v-${startRow}-${match.col}`;
      if (!scoredGroups.has(verticalKey)) {
        scoredGroups.add(verticalKey);
        gainedScore += match.vertical * 10;
      }
    }
  });

  const multiplier = 1 + activeCombo * 0.2;
  return { gainedScore: Math.floor(gainedScore * multiplier) };
};
