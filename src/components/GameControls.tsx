import type React from "react";
import type { GameState } from "../types/game";
import Button from "./Button";

interface GameControlsProps {
  gameState: GameState;
  onReset: () => void;
  onStartGame: () => void;
}

const GameControls: React.FC<GameControlsProps> = ({
  gameState,
  onReset,
  onStartGame,
}) => {
  const { score, isGameOver, isGameStarted } = gameState;

  return (
    <div className="flex flex-col items-center gap-4 sm:gap-6">
      <h1 className="bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500 bg-clip-text text-4xl font-bold text-transparent drop-shadow-lg sm:text-5xl md:text-6xl">
        Snake
      </h1>
      <div className="rounded-2xl border-2 border-emerald-400/50 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 px-4 py-3 text-2xl font-bold text-black shadow-2xl backdrop-blur-sm sm:px-6 sm:py-4 sm:text-3xl md:px-8 md:text-4xl">
        Score: {score}
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="primary"
          onClick={onStartGame}
          disabled={isGameStarted && !isGameOver}
          data-testid="start-button"
          size="sm"
          className="sm:size-md"
        >
          <span className="text-xl sm:text-2xl">🎮</span>
          <span className="text-sm sm:text-base">Start Game</span>
        </Button>
        <Button
          variant="secondary"
          onClick={onReset}
          data-testid="reset-button"
          size="sm"
          className="sm:size-md"
        >
          <span className="text-xl sm:text-2xl">🔄</span>
          <span className="text-sm sm:text-base">Reset</span>
        </Button>
      </div>
    </div>
  );
};

export default GameControls;
