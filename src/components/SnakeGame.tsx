import { GAME_CONFIG } from "../config/gameConfig";
import { useSnakeGame } from "../hooks/useSnakeGame";
import GameBoard from "./GameBoard";
import GameControls from "./GameControls";

const SnakeGame = () => {
  const { gameState, resetGame, startGame } = useSnakeGame(GAME_CONFIG);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-4">
      <GameControls
        gameState={gameState}
        onReset={resetGame}
        onStartGame={startGame}
      />
      <GameBoard gameState={gameState} />
    </div>
  );
};

export default SnakeGame;
