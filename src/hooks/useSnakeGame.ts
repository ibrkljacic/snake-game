import { useCallback, useEffect, useRef, useState } from "react";
import { GAME_CONFIG } from "../config/gameConfig";
import type { Direction, GameConfig, GameState, Position } from "../types/game";

/**
 * Shows a toast-like browser notification with better styling and behavior
 */
const showToastNotification = (
  title: string,
  body: string,
  type: "success" | "error" | "info" | "warning" = "info"
) => {
  if ("Notification" in window) {
    if (Notification.permission === "granted") {
      const notification = new Notification(title, {
        body,
        icon: "/vite.svg",
        badge: "/vite.svg",
        tag: "snake-game", // Replace previous notifications
        requireInteraction: true, // Force user to interact (prevents auto-dismiss)
        silent: true, // No sound
        data: { type },
      });

      // Auto-close after 5 seconds (longer duration)
      setTimeout(() => {
        notification.close();
      }, 5000);

      return notification;
    } else if (Notification.permission === "default") {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          showToastNotification(title, body, type);
        } else {
          alert(`${title}\n${body}`);
        }
      });
    } else {
      alert(`${title}\n${body}`);
    }
  } else {
    alert(`${title}\n${body}`);
  }
};

/**
 * Requests notification permission on app start
 */
const requestNotificationPermission = async () => {
  if ("Notification" in window && Notification.permission === "default") {
    await Notification.requestPermission();
  }
};

/**
 * Generates the initial snake position at the center of the board
 * @param boardSize - The size of the game board
 * @returns Array of positions representing the initial snake
 */
const getInitialSnake = (boardSize: number): Position[] => {
  const center = Math.floor(boardSize / 2);
  return [
    { x: center, y: center },
    { x: center - 1, y: center },
    { x: center - 2, y: center },
  ];
};

/**
 * Generates food at a random position that doesn't overlap with the snake
 * @param snake - Current snake positions
 * @param boardSize - The size of the game board
 * @returns Position for the new food
 */
const generateFood = (snake: Position[], boardSize: number): Position => {
  let food: Position;
  let attempts = 0;
  const maxAttempts = boardSize * boardSize; // Prevent infinite loops

  do {
    food = {
      x: Math.floor(Math.random() * boardSize),
      y: Math.floor(Math.random() * boardSize),
    };
    attempts++;

    // Safety check to prevent infinite loops
    if (attempts > maxAttempts) {
      console.warn("Unable to generate food position, using fallback");
      return { x: 0, y: 0 };
    }
  } while (snake.some(segment => segment.x === food.x && segment.y === food.y));

  return food;
};

/**
 * Calculates the next position based on current head position and direction
 * @param head - Current head position
 * @param direction - Current direction
 * @returns New head position (no wrap-around)
 */
const getNextPosition = (head: Position, direction: Direction): Position => {
  let newX = head.x;
  let newY = head.y;

  switch (direction) {
    case "UP":
      newY = head.y - 1;
      break;
    case "DOWN":
      newY = head.y + 1;
      break;
    case "LEFT":
      newX = head.x - 1;
      break;
    case "RIGHT":
      newX = head.x + 1;
      break;
    default:
      // Fallback to current position if invalid direction
      console.warn("Invalid direction:", direction);
      return head;
  }

  return { x: newX, y: newY };
};

/**
 * Checks if a position is within the board boundaries
 * @param position - Position to check
 * @param boardSize - The size of the game board
 * @returns True if position is within bounds
 */
const isWithinBounds = (position: Position, boardSize: number): boolean => {
  return (
    position.x >= 0 &&
    position.x < boardSize &&
    position.y >= 0 &&
    position.y < boardSize
  );
};

/**
 * Checks if a position collides with the snake body
 * @param position - Position to check
 * @param snake - Current snake positions
 * @returns True if collision detected
 */
const checkCollision = (position: Position, snake: Position[]): boolean => {
  return snake.some(
    segment => segment.x === position.x && segment.y === position.y
  );
};

/**
 * Custom hook for managing the Snake game state and logic
 * @param config - Game configuration
 * @returns Game state and control functions
 */
export const useSnakeGame = (config: GameConfig = GAME_CONFIG) => {
  // Validate configuration
  const validatedConfig = {
    boardSize: Math.max(5, Math.min(50, config.boardSize)), // Ensure reasonable bounds
    initialSpeed: Math.max(50, Math.min(500, config.initialSpeed)),
    speedIncrease: Math.max(1, Math.min(10, config.speedIncrease)),
    pointsPerFood: Math.max(1, Math.min(10, config.pointsPerFood)),
    winScore: Math.max(10, Math.min(100, config.winScore)),
  };

  const [gameState, setGameState] = useState<GameState>(() => {
    const initialSnake = getInitialSnake(validatedConfig.boardSize);
    return {
      snake: initialSnake,
      food: generateFood(initialSnake, validatedConfig.boardSize),
      direction: "RIGHT",
      score: 0,
      isGameOver: false,
      isGameStarted: false,
      boardSize: validatedConfig.boardSize,
    };
  });

  const gameLoopRef = useRef<number | null>(null);
  const lastDirectionRef = useRef<Direction>("RIGHT");
  const isProcessingRef = useRef<boolean>(false);

  // Request notification permission on mount
  useEffect(() => {
    requestNotificationPermission();
  }, []);

  /**
   * Resets the game to initial state
   */
  const resetGame = useCallback(() => {
    const initialSnake = getInitialSnake(validatedConfig.boardSize);
    setGameState({
      snake: initialSnake,
      food: generateFood(initialSnake, validatedConfig.boardSize),
      direction: "RIGHT",
      score: 0,
      isGameOver: false,
      isGameStarted: false,
      boardSize: validatedConfig.boardSize,
    });
    lastDirectionRef.current = "RIGHT";
    isProcessingRef.current = false;
  }, [validatedConfig.boardSize]);

  /**
   * Starts the game
   */
  const startGame = useCallback(() => {
    setGameState(prev => {
      // If the game is over, reset the game state before starting
      if (prev.isGameOver) {
        const initialSnake = getInitialSnake(validatedConfig.boardSize);
        showToastNotification("🎮 New Game Started!", "Good luck!", "success");
        return {
          snake: initialSnake,
          food: generateFood(initialSnake, validatedConfig.boardSize),
          direction: "RIGHT",
          score: 0,
          isGameOver: false,
          isGameStarted: true,
          boardSize: validatedConfig.boardSize,
        };
      }
      showToastNotification(
        "🎮 Game Started!",
        "Use arrow keys to move",
        "info"
      );
      return { ...prev, isGameStarted: true };
    });
    lastDirectionRef.current = "RIGHT";
    isProcessingRef.current = false;
  }, [validatedConfig.boardSize]);

  /**
   * Moves the snake one step in the current direction
   */
  const moveSnake = useCallback(() => {
    if (isProcessingRef.current) return; // Prevent concurrent updates

    isProcessingRef.current = true;

    setGameState(prev => {
      if (prev.isGameOver || !prev.isGameStarted) {
        isProcessingRef.current = false;
        return prev;
      }

      try {
        const newHead = getNextPosition(prev.snake[0], prev.direction);

        // Check wall collision (game ends immediately)
        if (!isWithinBounds(newHead, prev.boardSize)) {
          isProcessingRef.current = false;
          showToastNotification("💀 Game Over!", "You hit the wall!", "error");
          return { ...prev, isGameOver: true };
        }

        // Check self collision
        if (checkCollision(newHead, prev.snake)) {
          isProcessingRef.current = false;
          showToastNotification("💀 Game Over!", "You hit yourself!", "error");
          return { ...prev, isGameOver: true };
        }

        const newSnake = [newHead, ...prev.snake];
        let newScore = prev.score;
        let newFood = prev.food;

        // Check if food is eaten
        if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
          newScore += validatedConfig.pointsPerFood;
          newFood = generateFood(newSnake, prev.boardSize);
          showToastNotification(
            "🍎 Food Eaten!",
            `Score: ${newScore}`,
            "success"
          );
        } else {
          newSnake.pop(); // Remove tail if no food eaten
        }

        // Check win condition
        if (newScore >= validatedConfig.winScore) {
          isProcessingRef.current = false;
          showToastNotification(
            "🎉 You Win!",
            `Congratulations! Score: ${newScore}`,
            "success"
          );
          return {
            ...prev,
            snake: newSnake,
            food: newFood,
            score: newScore,
            isGameOver: true,
          };
        }

        isProcessingRef.current = false;
        return {
          ...prev,
          snake: newSnake,
          food: newFood,
          score: newScore,
        };
      } catch (error) {
        console.error("Error in moveSnake:", error);
        isProcessingRef.current = false;
        return { ...prev, isGameOver: true };
      }
    });
  }, [validatedConfig.pointsPerFood, validatedConfig.winScore]);

  /**
   * Changes the snake direction with validation
   */
  const changeDirection = useCallback((newDirection: Direction) => {
    setGameState(prev => {
      if (prev.isGameOver || !prev.isGameStarted) return prev;

      // Prevent reverse direction
      const opposites = {
        UP: "DOWN",
        DOWN: "UP",
        LEFT: "RIGHT",
        RIGHT: "LEFT",
      } as const;

      if (opposites[newDirection] === lastDirectionRef.current) {
        return prev;
      }

      lastDirectionRef.current = newDirection;
      return { ...prev, direction: newDirection };
    });
  }, []);

  // Handle keyboard input with debouncing
  useEffect(() => {
    let keyPressTimeout: number | null = null;

    const handleKeyPress = (event: KeyboardEvent) => {
      // Prevent default behavior for game keys
      const gameKeys = [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        " ",
        "r",
        "R",
      ];
      if (gameKeys.includes(event.key)) {
        event.preventDefault();
      }

      // Debounce rapid key presses
      if (keyPressTimeout) {
        clearTimeout(keyPressTimeout);
      }

      keyPressTimeout = window.setTimeout(() => {
        switch (event.key) {
          case "ArrowUp":
            changeDirection("UP");
            break;
          case "ArrowDown":
            changeDirection("DOWN");
            break;
          case "ArrowLeft":
            changeDirection("LEFT");
            break;
          case "ArrowRight":
            changeDirection("RIGHT");
            break;
          case " ":
            startGame();
            break;
          case "r":
          case "R":
            resetGame();
            break;
        }
      }, 50); // 50ms debounce
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
      if (keyPressTimeout) {
        clearTimeout(keyPressTimeout);
      }
    };
  }, [changeDirection, startGame, resetGame]);

  // Game loop with dynamic speed
  useEffect(() => {
    if (gameState.isGameOver) {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
      }
      return;
    }

    if (!gameState.isGameStarted) {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
      }
      return;
    }

    // Calculate speed with a more gradual progression
    const speedReduction =
      Math.floor(gameState.score / 10) * validatedConfig.speedIncrease;
    const speed = Math.max(80, validatedConfig.initialSpeed - speedReduction);

    gameLoopRef.current = setInterval(moveSnake, speed);

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
      }
    };
  }, [
    gameState.isGameOver,
    gameState.isGameStarted,
    gameState.score,
    moveSnake,
    validatedConfig.initialSpeed,
    validatedConfig.speedIncrease,
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, []);

  return {
    gameState,
    resetGame,
    startGame,
    changeDirection,
  };
};
