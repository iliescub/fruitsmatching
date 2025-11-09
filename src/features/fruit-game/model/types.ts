import { Coordinate, FruitGrid } from "../../../entities/fruit";
import { INITIAL_MOVES } from "../lib/config";

export type GameState = {
  grid: FruitGrid;
  selected: Coordinate | null;
  score: number;
  lastScore: number;
  moves: number;
  combo: number;
  isLocked: boolean;
  bestScore: number;
};

export type GameAction =
  | { type: "reset"; payload: { grid: FruitGrid; bestScore?: number } }
  | { type: "setGrid"; payload: { grid: FruitGrid } }
  | { type: "select"; payload: { coordinate: Coordinate | null } }
  | { type: "updateScore"; payload: { gainedScore: number; combo: number } }
  | { type: "resetCombo" }
  | { type: "decrementMoves" }
  | { type: "setLocked"; payload: boolean };

export const createInitialState = (grid: FruitGrid, bestScore = 0): GameState => ({
  grid,
  selected: null,
  score: 0,
  lastScore: 0,
  moves: INITIAL_MOVES,
  combo: 0,
  isLocked: false,
  bestScore,
});

export const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case "reset":
      return createInitialState(action.payload.grid, action.payload.bestScore ?? state.bestScore);
    case "setGrid":
      return { ...state, grid: action.payload.grid };
    case "select":
      return { ...state, selected: action.payload.coordinate };
    case "updateScore": {
      const nextScore = state.score + action.payload.gainedScore;
      return {
        ...state,
        score: nextScore,
        lastScore: action.payload.gainedScore,
        combo: action.payload.combo,
        bestScore: Math.max(state.bestScore, nextScore),
      };
    }
    case "resetCombo":
      return { ...state, combo: 0, lastScore: 0 };
    case "decrementMoves":
      return { ...state, moves: state.moves - 1 };
    case "setLocked":
      return { ...state, isLocked: action.payload };
    default:
      return state;
  }
};
