import { Coordinate, FruitGrid } from "../../../entities/fruit";

export type GameBoardProps = {
  grid: FruitGrid;
  locked: boolean;
  selected: Coordinate | null;
  onSelect: (coordinate: Coordinate) => void;
};

export const GameBoard = ({ grid, locked, selected, onSelect }: GameBoardProps) => (
  <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${grid.length}, 1fr)` }}>
    {grid.map((row, rowIndex) =>
      row.map((cell, colIndex) => {
        const isSelected = selected?.row === rowIndex && selected?.col === colIndex;
        return (
          <button
            key={cell.id}
            onClick={() => onSelect({ row: rowIndex, col: colIndex })}
            disabled={locked}
            className={`aspect-square rounded-2xl text-4xl flex items-center justify-center transition-all duration-300 transform font-bold ${
              cell.matched ? "scale-0 opacity-0" : "scale-100 opacity-100"
            } ${
              isSelected
                ? "bg-gradient-to-br from-yellow-300 to-orange-300 scale-110 shadow-xl ring-4 ring-yellow-400"
                : "bg-gradient-to-br from-orange-50 to-pink-50 hover:from-orange-100 hover:to-pink-100 hover:scale-105 shadow-md hover:shadow-lg"
            } ${locked ? "cursor-not-allowed" : "cursor-pointer active:scale-95"} ${
              cell.spawnState === "spawning" ? "fruit-fade-in" : ""
            }`}
          >
            {cell.fruit}
          </button>
        );
      })
    )}
  </div>
);
