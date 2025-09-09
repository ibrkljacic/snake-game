import type React from "react";
import type { GameState } from "../types/game";
import { cn } from "../utils/cn";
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
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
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
      <div className="flex items-center justify-center">
        {isGameOver && (
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                "rounded-2xl border px-4 py-3 text-xl font-bold shadow-2xl backdrop-blur-sm sm:px-6 sm:py-4 sm:text-2xl md:px-8 md:text-3xl",
                gameState.score >= 30
                  ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-400 shadow-emerald-500/25"
                  : "border-red-400/30 bg-red-500/10 text-red-400 shadow-red-500/25"
              )}
            >
              {gameState.score >= 30 ? "🎉 You Win! 🎉" : "💀 Game Over 💀"}
            </div>
            <div className="px-4 text-center text-xs text-black sm:text-sm">
              <span className="sm:hidden">
                Tap Start Game to play again or Reset to restart
              </span>
              <span className="hidden sm:inline">
                Press{" "}
                <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                  Space
                </kbd>{" "}
                to start a new game or{" "}
                <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                  R
                </kbd>{" "}
                to reset
              </span>
            </div>
          </div>
        )}
        {!isGameStarted && !isGameOver && (
          <div className="flex flex-col items-center gap-2">
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-lg text-black/90 shadow-lg backdrop-blur-sm sm:px-6 sm:text-xl">
              <span className="sm:hidden">Tap Start Game to begin</span>
              <span className="hidden sm:inline">
                Press{" "}
                <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                  Space
                </kbd>{" "}
                or click Start to begin
              </span>
            </div>
            <div className="px-4 text-center text-xs text-black sm:text-sm">
              <span className="sm:hidden">
                Use Reset button to restart anytime
              </span>
              <span className="hidden sm:inline">
                Press{" "}
                <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                  R
                </kbd>{" "}
                anytime to reset the game
              </span>
            </div>
          </div>
        )}
        {isGameStarted && !isGameOver && (
          <div className="flex flex-col items-center gap-2">
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-lg text-black/90 shadow-lg backdrop-blur-sm sm:px-6 sm:text-xl">
              <span className="sm:hidden">
                Game is running - use Reset button to restart
              </span>
              <span className="hidden sm:inline">
                Use{" "}
                <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                  ↑
                </kbd>{" "}
                <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                  ↓
                </kbd>{" "}
                <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                  ←
                </kbd>{" "}
                <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                  →
                </kbd>{" "}
                to move
              </span>
            </div>
            <div className="px-4 text-center text-xs text-black sm:text-sm">
              <span className="sm:hidden">Use Reset button to restart</span>
              <span className="hidden sm:inline">
                Press{" "}
                <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                  R
                </kbd>{" "}
                to reset
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameControls;
