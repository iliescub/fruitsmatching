import { FRUITS } from "../../entities/fruit";

export const PageHero = () => (
  <div className="text-center mb-6">
    <div className="flex items-center justify-center gap-3 mb-3">
      <div className="text-5xl animate-bounce">{FRUITS[0]}</div>
      <h1 className="text-5xl font-black text-white drop-shadow-lg">Fruit Splash</h1>
      <div className="text-5xl animate-bounce" style={{ animationDelay: "0.2s" }}>
        {FRUITS[1]}
      </div>
    </div>
    <p className="text-white text-lg font-semibold drop-shadow">Match 3 or more juicy fruits!</p>
  </div>
);
