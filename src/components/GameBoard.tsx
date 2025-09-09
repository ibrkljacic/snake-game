import type React from "react";
import { useMemo } from "react";
import type { GameState } from "../types/game";

interface GameBoardProps {
  gameState: GameState;
}

/**
 * GameBoard component that renders the snake game grid
 * Optimized for performance with memoization and accessibility features
 */
const GameBoard: React.FC<GameBoardProps> = ({ gameState }) => {
  const { snake, food, boardSize } = gameState;

  // Memoize the snake positions for better performance
  const snakePositions = useMemo(() => {
    const positions = new Set<string>();
    snake.forEach(segment => {
      positions.add(`${segment.x},${segment.y}`);
    });
    return positions;
  }, [snake]);

  // Memoize the snake head position
  const snakeHead = useMemo(() => snake[0], [snake]);

  // Memoize the grid cells to prevent unnecessary re-renders
  const gridCells = useMemo(() => {
    /**
     * Checks if a position contains a snake segment
     */
    const isSnakeSegment = (x: number, y: number): boolean => {
      return snakePositions.has(`${x},${y}`);
    };

    /**
     * Checks if a position contains the snake head
     */
    const isSnakeHead = (x: number, y: number): boolean => {
      return snakeHead?.x === x && snakeHead?.y === y;
    };

    /**
     * Checks if a position contains food
     */
    const isFood = (x: number, y: number): boolean => {
      return food.x === x && food.y === y;
    };

    /**
     * Renders a single cell with proper styling and accessibility
     */
    const renderCell = (x: number, y: number) => {
      const isHead = isSnakeHead(x, y);
      const isSegment = isSnakeSegment(x, y);
      const isFoodCell = isFood(x, y);

      let ariaLabel = "Empty cell";
      let bgClass = "bg-black";

      if (isHead) {
        bgClass = "bg-emerald-500";
        ariaLabel = "Snake head";
      } else if (isSegment) {
        bgClass = "bg-emerald-400";
        ariaLabel = "Snake body";
      } else if (isFoodCell) {
        bgClass = "bg-blue-500";
        ariaLabel = "Food";
      }

      return (
        <div
          key={`${x}-${y}`}
          className={`h-6 w-6 border border-gray-600 transition-all duration-200 ease-in-out ${bgClass}`}
          style={{
            width: "24px",
            height: "24px",
            boxShadow: isHead
              ? "0 0 8px rgba(16, 185, 129, 0.6)"
              : isSegment
                ? "0 0 4px rgba(52, 211, 153, 0.4)"
                : isFoodCell
                  ? "0 0 8px rgba(59, 130, 246, 0.6)"
                  : "none",
          }}
          role="gridcell"
          aria-label={ariaLabel}
          data-testid={`cell-${x}-${y}`}
          data-x={x}
          data-y={y}
        />
      );
    };

    const cells = [];
    for (let y = 0; y < boardSize; y++) {
      for (let x = 0; x < boardSize; x++) {
        cells.push(renderCell(x, y));
      }
    }
    return cells;
  }, [boardSize, snakePositions, snakeHead, food]);

  return (
    <div
      className="grid"
      style={{
        gridTemplateColumns: `repeat(${boardSize}, 1fr)`,
        gridTemplateRows: `repeat(${boardSize}, 1fr)`,
        width: `${boardSize * 24}px`,
        height: `${boardSize * 24}px`,
      }}
      role="grid"
      aria-label={`Snake game board, ${boardSize} by ${boardSize} grid`}
      aria-rowcount={boardSize}
      aria-colcount={boardSize}
      data-testid="game-board"
    >
      {gridCells}
    </div>
  );
};

export default GameBoard;
