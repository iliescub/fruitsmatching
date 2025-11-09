import { GAME_OVER_ICON } from "../lib/config";

type GameOverModalProps = {
  score: number;
  onRetry: () => void;
};

export const GameOverModal = ({ score, onRetry }: GameOverModalProps) => (
  <div className="mt-4 bg-white rounded-3xl p-8 text-center shadow-2xl">
    <div className="text-6xl mb-4">{GAME_OVER_ICON}</div>
    <h2 className="text-4xl font-black text-gray-800 mb-2">Game Over!</h2>
    <p className="text-gray-600 text-xl mb-1">Final Score</p>
    <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600 mb-6">{score}</p>
    <button
      onClick={onRetry}
      className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
    >
      Play Again
    </button>
  </div>
);
