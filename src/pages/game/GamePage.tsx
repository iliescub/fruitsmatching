import { useMemo } from "react";
import { useFruitGameMachine } from "../../features/fruit-game/model/useFruitGameMachine";
import { Controls } from "../../features/fruit-game/ui/Controls";
import { GameBoard } from "../../features/fruit-game/ui/GameBoard";
import { GameOverModal } from "../../features/fruit-game/ui/GameOverModal";
import { Hud } from "../../features/fruit-game/ui/Hud";
import { PageHero } from "../../shared/components/PageHero";

export const GamePage = () => {
  const { state, actions } = useFruitGameMachine();
  const boardLocked = state.isLocked || state.moves <= 0;
  const isGameOver = useMemo(() => state.moves === 0, [state.moves]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-pink-400 to-purple-500 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <PageHero />
        <Hud score={state.score} lastScore={state.lastScore} moves={state.moves} combo={state.combo} bestScore={state.bestScore} />
        <Controls onReset={actions.resetGame} />
        <div className="bg-white rounded-3xl p-6 shadow-2xl mt-6">
          <GameBoard grid={state.grid} locked={boardLocked} selected={state.selected} onSelect={actions.handleSelection} />
        </div>
        {isGameOver && <GameOverModal score={state.score} onRetry={actions.resetGame} />}
      </div>
    </div>
  );
};
