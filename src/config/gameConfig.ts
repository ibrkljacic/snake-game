import type { GameConfig } from "../types/game";

// Main game configuration - modify these values to customize the game
export const GAME_CONFIG: GameConfig = {
  boardSize: 20,
  initialSpeed: 150,
  speedIncrease: 3,
  pointsPerFood: 3,
  winScore: 30,
};
