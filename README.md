# Snake Game

A fully playable Snake game built with React 19+, TypeScript 5.8+, and Tailwind CSS. The game runs in the browser and features smooth gameplay with keyboard controls. This is a production-ready implementation with comprehensive documentation and best practices.

## 🎮 Features

- **Fully Playable**: Complete Snake game with all core mechanics
- **Responsive Design**: Modern UI with Tailwind CSS and tailwind-merge
- **Keyboard Controls**: Arrow keys for movement, space to start, R to reset
- **Configurable Board Size**: Default 20×20 grid, easily configurable
- **Score Tracking**: Real-time score display with prominent styling
- **Game States**: Start, game over, and reset handling with smart button states
- **Reusable Components**: Custom Button component with multiple variants
- **TypeScript**: Full type safety throughout the application
- **Modern React**: Built with React 19+ functional components and hooks
- **Performance Optimized**: Efficient rendering and state management
- **Accessibility**: Keyboard navigation and screen reader support
- **Cross-browser Compatible**: Works on all modern browsers

## 🎯 Game Controls

- **Arrow Keys**: Move the snake (Up, Down, Left, Right)
- **Space**: Start the game (or start a new game after game over)
- **R**: Reset the game (works anytime)
- **Mouse**: Click Start Game or Reset buttons

## 🚀 How to Play

1. Click the "Start Game" button or press Space to begin
2. Use arrow keys to control the snake's direction
3. Eat the blue food to grow and increase your score by 3 points
4. Avoid hitting walls or your own tail
5. Reach 30 points to win the game!
6. After game over, press Space to start a new game or R to reset

## 🎯 Game Rules

### Movement

- The snake moves automatically one cell every tick
- Arrow keys change the snake's direction for the next tick
- Hitting any wall immediately ends the game

### Growth & Scoring

- The snake gains +1 segment each time food is eaten
- Each food item gives +3 points
- A single blue food item is always present on an empty cell
- Eating food immediately spawns new food elsewhere

### Game Over Conditions

The game ends when any of the following occurs:

1. **Win**: Score reaches 30 points
2. **Lose**: Snake collides with a wall
3. **Lose**: Snake collides with itself

## 📦 Installation and Setup

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Quick Start

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd snake-game
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Production Build

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 🏗️ Project Architecture

```
src/
├── components/
│   ├── Button.tsx         # Reusable button component with variants
│   ├── GameBoard.tsx      # Renders the game grid with optimized rendering
│   ├── GameControls.tsx   # UI controls, score display, and instructions
│   └── SnakeGame.tsx      # Main game component orchestrator
├── hooks/
│   └── useSnakeGame.ts    # Game logic and state management
├── types/
│   └── game.ts           # TypeScript type definitions
├── config/
│   └── gameConfig.ts     # Game configuration and presets
├── utils/
│   └── cn.ts             # Tailwind-merge utility for class management
├── App.tsx               # Main application component
└── main.tsx             # Application entry point
```

## 🔧 Technical Implementation

### Game Logic (`useSnakeGame` Hook)

The game logic is implemented as a custom React hook that manages:

- **Game State**: Snake position, food location, score, game status
- **Movement Logic**: Direction changes and collision detection
- **Game Loop**: Continuous movement with speed progression
- **Keyboard Input**: Event handling for controls with debouncing
- **Collision Detection**: Wall and self-collision checks
- **Performance Optimization**: Efficient state updates and cleanup

### Key Technical Features

1. **Thread-Safe Design**: All state updates are handled through React's state management
2. **Memory Management**: Proper cleanup of intervals and event listeners
3. **Performance Optimized**: Minimal re-renders and efficient algorithms
4. **Type Safety**: Full TypeScript implementation with strict typing
5. **Error Handling**: Graceful handling of edge cases and errors

### Components Architecture

- **SnakeGame**: Main container component that orchestrates the game
- **GameBoard**: Renders the grid with optimized cell rendering
- **GameControls**: Displays score, controls, game status, and keyboard instructions
- **Button**: Reusable button component with variants (primary, secondary, success, danger)

### Styling Approach

- **Tailwind CSS + tailwind-merge**: All styling using Tailwind CSS with intelligent class merging
- **No Custom CSS**: Eliminated all custom CSS files for better maintainability
- **Responsive Design**: Mobile-first responsive design with Tailwind breakpoints
- **Modern UI**: Clean, professional appearance with consistent spacing and colors
- **Smart Button States**: Buttons are always visible but disabled when appropriate
- **Keyboard Instructions**: Clear visual keyboard shortcuts with styled `<kbd>` elements

### Configuration System

The game uses a single, easily modifiable configuration:

```typescript
// Main game configuration - modify these values to customize the game
export const GAME_CONFIG: GameConfig = {
  boardSize: 20,
  initialSpeed: 150,
  speedIncrease: 3,
  pointsPerFood: 3,
  winScore: 30,
};
```

**Configuration Options:**

- `boardSize`: Grid size (e.g., 20 for 20x20 board)
- `initialSpeed`: Starting game speed in milliseconds
- `speedIncrease`: How much faster the game gets per food eaten
- `pointsPerFood`: Points awarded for each food eaten
- `winScore`: Score needed to win the game

## 🧪 Testing and Quality Assurance

### Code Quality

- **ESLint**: Comprehensive linting rules for code quality
- **TypeScript**: Strict type checking for type safety
- **Prettier**: Consistent code formatting
- **Build Verification**: Production build testing

### Manual Testing Checklist

- [x] Game starts correctly
- [x] Snake movement responds to arrow keys
- [x] Food generation works properly
- [x] Score increases when eating food
- [x] Game over detection works
- [x] Reset functionality works
- [x] Keyboard shortcuts work
- [x] Responsive design on different screen sizes
- [x] Performance is smooth (60fps)
- [x] No memory leaks

### Browser Compatibility

Tested and working in:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Performance Optimizations

### Rendering Optimizations

1. **Efficient Grid Rendering**: Uses CSS Grid for optimal performance
2. **Minimal Re-renders**: State updates are optimized to prevent unnecessary renders
3. **Debounced Input**: Keyboard input is properly debounced
4. **Memory Management**: Proper cleanup of intervals and event listeners

### Bundle Optimization

- **Tree Shaking**: Unused code is eliminated
- **Code Splitting**: Efficient bundling with Vite
- **Minification**: Production builds are minified
- **Gzip Compression**: Assets are optimized for delivery

## 🔒 Security Considerations

- **No External Dependencies**: All game logic is self-contained
- **Input Validation**: All user inputs are properly validated
- **XSS Prevention**: React's built-in XSS protection
- **No Sensitive Data**: No user data is collected or stored

## 📱 Accessibility Features

- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **High Contrast**: Good color contrast for visibility
- **Focus Management**: Proper focus indicators

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production with optimization
- `npm run lint` - Run ESLint for code quality
- `npm run preview` - Preview production build locally

### Dependencies

- **React 19+**: Latest React with modern features
- **TypeScript 5.8+**: Type safety and modern JavaScript features
- **Tailwind CSS**: Utility-first CSS framework
- **tailwind-merge**: Intelligent Tailwind class merging
- **clsx**: Conditional class name utility
- **Vite**: Fast build tool and development server

### Development Guidelines

1. **TypeScript First**: All new code must be properly typed
2. **Component Structure**: Use functional components with hooks
3. **State Management**: Use React's built-in state management
4. **Performance**: Consider performance implications of changes
5. **Testing**: Test all new features manually

### Code Style

- Use TypeScript for all new files
- Follow ESLint rules
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components small and focused

## 🚀 Deployment

### Static Hosting

The built application can be deployed to any static hosting service:

- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Connect your repository for automatic deployment
- **GitHub Pages**: Use GitHub Actions for deployment
- **AWS S3**: Upload to S3 bucket with CloudFront

### Environment Variables

No environment variables are required for this application.

### Build Output

The build process generates:

- `dist/index.html` - Main HTML file
- `dist/assets/` - Optimized CSS and JavaScript files
- `dist/vite.svg` - Static assets

## 🔮 Future Enhancements

Potential improvements that could be added:

- **Sound Effects**: Audio feedback for game events
- **High Score Persistence**: Local storage for high scores
- **Difficulty Levels**: Multiple speed and complexity options
- **Mobile Touch Controls**: Touch gestures for mobile devices
- **Power-ups**: Special items with unique effects
- **Obstacles**: Static obstacles on the game board
- **Multiplayer Support**: Real-time multiplayer gameplay
- **Leaderboards**: Global score tracking
- **Custom Themes**: Different visual themes
- **Game Modes**: Time attack, survival, etc.

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

If you encounter any issues or have questions:

1. Check the documentation above
2. Review the code comments
3. Open an issue on GitHub
4. Contact the maintainers

---

**Built with ❤️ using React 19, TypeScript 5.8, and Tailwind CSS**
