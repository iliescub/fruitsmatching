import { RotateCcw } from "lucide-react";

type ControlsProps = {
  onReset: () => void;
};

export const Controls = ({ onReset }: ControlsProps) => (
  <button
    onClick={onReset}
    className="w-full bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
  >
    <RotateCcw size={20} />
    New Game
  </button>
);
