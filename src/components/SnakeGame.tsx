import { GAME_CONFIG } from "../config/gameConfig";
import { useSnakeGame } from "../hooks/useSnakeGame";
import GameBoard from "./GameBoard";
import GameControls from "./GameControls";

const SnakeGame = () => {
  const { gameState, resetGame, startGame } = useSnakeGame(GAME_CONFIG);

  return (
    <div className="flex min-h-screen flex-1 flex-col items-center justify-center gap-2 p-2 sm:gap-4 sm:p-4">
      <GameControls
        gameState={gameState}
        onReset={resetGame}
        onStartGame={startGame}
      />
      <div className="flex w-full max-w-[480px] items-center justify-center">
        <GameBoard gameState={gameState} />
      </div>
    </div>
  );
};

export default SnakeGame;
