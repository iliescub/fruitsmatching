/**
 * Fruit domain primitives shared across the game feature.
 */
export const FRUITS = ["\u{1F34E}", "\u{1F347}", "\u{1F34A}", "\u{1F353}", "\u{1F34D}", "\u{1F95D}"] as const;

export type FruitSymbol = (typeof FRUITS)[number];

export type FruitCell = {
  fruit: FruitSymbol;
  id: string;
  matched: boolean;
  spawnState: "idle" | "spawning";
};

export type FruitGrid = FruitCell[][];

export type Coordinate = {
  row: number;
  col: number;
};

export const createFruitCell = (row: number, col: number, fruit?: FruitSymbol): FruitCell => ({
  fruit: fruit ?? FRUITS[Math.floor(Math.random() * FRUITS.length)],
  id: `${row}-${col}`,
  matched: false,
  spawnState: "spawning",
});
