import { Trophy, Star, Zap } from "lucide-react";

export type HudProps = {
  score: number;
  lastScore: number;
  moves: number;
  combo: number;
  bestScore: number;
};

export const Hud = ({ score, lastScore, moves, combo, bestScore }: HudProps) => (
  <div className="bg-white rounded-3xl shadow-2xl p-5 mb-4">
    <div className="flex justify-between items-center gap-4">
      <div className="flex-1 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl p-4 shadow-inner">
        <div className="flex items-center gap-2 mb-1">
          <Trophy className="text-yellow-600" size={24} />
          <span className="text-yellow-800 font-bold text-sm">SCORE</span>
        </div>
        <div className="text-yellow-900 text-3xl font-black">{score}</div>
        <div className="text-yellow-700 text-sm font-semibold">Best: {bestScore}</div>
        {lastScore > 0 && <div className="text-green-600 font-bold text-sm animate-pulse">+{lastScore}</div>}
      </div>

      <div className="flex-1 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-4 shadow-inner">
        <div className="flex items-center gap-2 mb-1">
          <Star className="text-blue-600" size={24} />
          <span className="text-blue-800 font-bold text-sm">MOVES</span>
        </div>
        <div className={`text-3xl font-black ${moves <= 5 ? "text-red-600" : "text-blue-900"}`}>{moves}</div>
      </div>

      {combo > 0 && (
        <div className="flex-1 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-4 shadow-inner animate-pulse">
          <div className="flex items-center gap-2 mb-1">
            <Zap className="text-purple-600" size={24} />
            <span className="text-purple-800 font-bold text-sm">COMBO</span>
          </div>
          <div className="text-purple-900 text-3xl font-black">x{combo}</div>
        </div>
      )}
    </div>
  </div>
);
