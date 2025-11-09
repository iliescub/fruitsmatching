import { useCallback, useEffect, useReducer, useRef } from "react";
import { Coordinate, FruitGrid } from "../../../entities/fruit";
import { SPAWN_ANIMATION_MS } from "../lib/config";
import { createInitialGrid, dropFruits, swapCells } from "../lib/grid";
import { detectMatches } from "../lib/matching";
import { calculateScore } from "../lib/scoring";
import { GameState, createInitialState, gameReducer } from "./types";

const HIGH_SCORE_STORAGE_KEY = "fruit-splash:bestScore";

const readBestScore = () => {
  if (typeof window === "undefined") return 0;
  const stored = window.localStorage.getItem(HIGH_SCORE_STORAGE_KEY);
  const parsed = stored ? Number(stored) : 0;
  return Number.isFinite(parsed) ? parsed : 0;
};

const writeBestScore = (value: number) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(HIGH_SCORE_STORAGE_KEY, value.toString());
  } catch {
    /* ignore persistence errors */
  }
};

export const useFruitGameMachine = () => {
  const [state, dispatch] = useReducer(
    gameReducer,
    undefined as unknown as GameState,
    () => createInitialState(createInitialGrid(), readBestScore())
  );

  const gridRef = useRef(state.grid);
  const comboRef = useRef(state.combo);
  const spawnTimeouts = useRef<number[]>([]);
  const animationTimeouts = useRef<number[]>([]);

  useEffect(() => {
    gridRef.current = state.grid;
    comboRef.current = state.combo;
  }, [state.grid, state.combo]);

  useEffect(() => {
    writeBestScore(state.bestScore);
  }, [state.bestScore]);

  const clearAllTimeouts = useCallback(() => {
    spawnTimeouts.current.forEach((id) => window.clearTimeout(id));
    animationTimeouts.current.forEach((id) => window.clearTimeout(id));
    spawnTimeouts.current = [];
    animationTimeouts.current = [];
  }, []);

  const scheduleSpawnSettle = useCallback(() => {
    const timeoutId = window.setTimeout(() => {
      const settledGrid = gridRef.current.map((row) =>
        row.map((cell) => (cell.spawnState === "spawning" ? { ...cell, spawnState: "idle" as const } : cell))
      );
      gridRef.current = settledGrid;
      dispatch({ type: "setGrid", payload: { grid: settledGrid } });
      spawnTimeouts.current = spawnTimeouts.current.filter((id) => id !== timeoutId);
    }, SPAWN_ANIMATION_MS);

    spawnTimeouts.current.push(timeoutId);
  }, [dispatch]);

  useEffect(() => {
    scheduleSpawnSettle();
    return () => {
      clearAllTimeouts();
    };
  }, [scheduleSpawnSettle, clearAllTimeouts]);

  const settleMatches = useCallback(
    (gridSnapshot: FruitGrid, comboBase: number) => {
      const matches = detectMatches(gridSnapshot);
      if (matches.length === 0) {
        dispatch({ type: "resetCombo" });
        dispatch({ type: "setLocked", payload: false });
        return;
      }

      const nextCombo = comboBase + 1;
      const { gainedScore } = calculateScore(matches, gridSnapshot, nextCombo);
      dispatch({ type: "updateScore", payload: { gainedScore, combo: nextCombo } });

      const { grid: collapsedGrid, spawnedNewFruits } = dropFruits(gridSnapshot, matches);
      gridRef.current = collapsedGrid;
      dispatch({ type: "setGrid", payload: { grid: collapsedGrid } });

      if (spawnedNewFruits) {
        scheduleSpawnSettle();
      }

      const timeoutId = window.setTimeout(() => {
        settleMatches(gridRef.current, nextCombo);
      }, 400);
      animationTimeouts.current.push(timeoutId);
    },
    [dispatch, scheduleSpawnSettle]
  );

  const executeSwap = useCallback(
    (from: Coordinate, to: Coordinate) => {
      dispatch({ type: "setLocked", payload: true });
      const swapped = swapCells(gridRef.current, from, to);
      gridRef.current = swapped;
      dispatch({ type: "setGrid", payload: { grid: swapped } });

      const timeoutId = window.setTimeout(() => {
        settleMatches(gridRef.current, comboRef.current);
      }, 300);
      animationTimeouts.current.push(timeoutId);
    },
    [dispatch, settleMatches]
  );

  const handleSelection = useCallback(
    (coordinate: Coordinate) => {
      if (state.isLocked || state.moves <= 0) return;

      if (!state.selected) {
        dispatch({ type: "select", payload: { coordinate } });
        return;
      }

      const rowDiff = Math.abs(state.selected.row - coordinate.row);
      const colDiff = Math.abs(state.selected.col - coordinate.col);

      if ((rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1)) {
        dispatch({ type: "select", payload: { coordinate: null } });
        dispatch({ type: "decrementMoves" });
        executeSwap(state.selected, coordinate);
      } else {
        dispatch({ type: "select", payload: { coordinate } });
      }
    },
    [state.isLocked, state.moves, state.selected, executeSwap]
  );

  const resetGame = useCallback(() => {
    clearAllTimeouts();
    const freshGrid = createInitialGrid();
    gridRef.current = freshGrid;
    dispatch({ type: "reset", payload: { grid: freshGrid, bestScore: state.bestScore } });
    scheduleSpawnSettle();
  }, [clearAllTimeouts, scheduleSpawnSettle, state.bestScore]);

  return {
    state,
    actions: {
      handleSelection,
      resetGame,
    },
  };
};
