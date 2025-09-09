export interface Position {
  x: number;
  y: number;
}

export interface GameState {
  snake: Position[];
  food: Position;
  direction: Direction;
  score: number;
  isGameOver: boolean;
  isGameStarted: boolean;
  boardSize: number;
}

export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

export interface GameConfig {
  boardSize: number;
  initialSpeed: number;
  speedIncrease: number;
  pointsPerFood: number;
  winScore: number;
}
