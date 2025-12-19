# Snake Game

A modern, browser-based Snake Game built with HTML, CSS, and JavaScript.

## Features
- Responsive UI with a glowing, rounded snake and food
- Score, high score, and timer display
- Start and Game Over modals
- Keyboard controls (arrow keys)
- Game ends on wall or self-collision

## How to Play
1. Open `index.html` in your browser.
2. Click **Start Game**.
3. Use the arrow keys to control the snake.
4. Eat the red food to grow and score points.
5. The game ends if you hit the wall or yourself.

## JavaScript Logic Overview
- The board is generated dynamically as a grid of blocks.
- The snake is an array of coordinates; its head moves in the current direction.
- Food is randomly placed; eating it grows the snake and increases the score.
- The game loop runs on a timer, updating the snake's position and checking for collisions.
- Game over is triggered on wall or self-collision, showing a modal and allowing restart.

## Main Game Loop (Simplified)
```js
function gameLoop() {
    // Determine new head position based on direction
    // Check for wall collision
    // Check for self-collision
    // Check for food consumption
    // Move snake (add new head, remove tail)
    // Render board
}
```

## Self-Collision Detection
```js
for (let i = 0; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
        // Game over
    }
}
```

## Controls
- **Arrow keys**: Move the snake
- **Start/Restart buttons**: Begin or restart the game

---

Feel free to fork, modify, and enjoy!
