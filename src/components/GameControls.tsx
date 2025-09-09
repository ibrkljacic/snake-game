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

  fetch("https://api.github.com/users/octocat")
    .then(res => {
      console.log("headers: ", res.headers);
      return res.json();
    })
    .then(data => {
      console.log(data);
    });

  return (
    <div className="flex flex-col items-center gap-6">
      <h1 className="bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500 bg-clip-text text-6xl font-bold text-transparent drop-shadow-lg">
        Snake
      </h1>
      <div className="rounded-2xl border-2 border-emerald-400/50 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 px-8 py-4 text-4xl font-bold text-black shadow-2xl backdrop-blur-sm">
        Score: {score}
      </div>
      <div className="flex gap-4">
        <Button
          variant="primary"
          onClick={onStartGame}
          disabled={isGameStarted && !isGameOver}
          data-testid="start-button"
        >
          <span className="text-2xl">🎮</span>
          <span>Start Game</span>
        </Button>
        <Button
          variant="secondary"
          onClick={onReset}
          data-testid="reset-button"
        >
          <span className="text-2xl">🔄</span>
          <span>Reset</span>
        </Button>
      </div>
      <div className="flex items-center justify-center">
        {isGameOver && (
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                "rounded-2xl border px-8 py-4 text-3xl font-bold shadow-2xl backdrop-blur-sm",
                gameState.score >= 30
                  ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-400 shadow-emerald-500/25"
                  : "border-red-400/30 bg-red-500/10 text-red-400 shadow-red-500/25"
              )}
            >
              {gameState.score >= 30 ? "🎉 You Win! 🎉" : "💀 Game Over 💀"}
            </div>
            <div className="text-sm text-black">
              Press{" "}
              <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                Space
              </kbd>{" "}
              to start a new game or{" "}
              <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                R
              </kbd>{" "}
              to reset
            </div>
          </div>
        )}
        {!isGameStarted && !isGameOver && (
          <div className="flex flex-col items-center gap-2">
            <div className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-xl text-black/90 shadow-lg backdrop-blur-sm">
              Press{" "}
              <kbd className="rounded bg-white/10 px-2 py-1 text-xs">Space</kbd>{" "}
              or click Start to begin
            </div>
            <div className="text-sm text-black">
              Press{" "}
              <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                R
              </kbd>{" "}
              anytime to reset the game
            </div>
          </div>
        )}
        {isGameStarted && !isGameOver && (
          <div className="flex flex-col items-center gap-2">
            <div className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-xl text-black/90 shadow-lg backdrop-blur-sm">
              Use <kbd className="rounded bg-white/10 px-2 py-1 text-xs">↑</kbd>{" "}
              <kbd className="rounded bg-white/10 px-2 py-1 text-xs">↓</kbd>{" "}
              <kbd className="rounded bg-white/10 px-2 py-1 text-xs">←</kbd>{" "}
              <kbd className="rounded bg-white/10 px-2 py-1 text-xs">→</kbd> to
              move
            </div>
            <div className="text-sm text-black">
              Press{" "}
              <kbd className="rounded bg-white/20 px-2 py-1 text-xs text-black">
                R
              </kbd>{" "}
              to reset
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameControls;
