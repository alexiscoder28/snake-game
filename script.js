const board = document.querySelector('.board');
const startBtn = document.querySelector('.start-btn');
const modal = document.querySelector('.modal');
const startGameDiv = document.querySelector('.start-game');
const gameOverDiv = document.querySelector('.game-over');
const restartBtn = document.querySelector('.restart-btn');

const highScoreEl = document.getElementById('high-score');
const ScoreEl = document.getElementById('score');
const TimeEl = document.getElementById('time');

const blockHeight = 50;
const blockWidth = 50;

let HighScore = localStorage.getItem('highScore') || 0;
let Score = 0;
let Time = `00-00`;

highScoreEl.innerText = `High Score: ${HighScore}`;
ScoreEl.innerText = `Score: ${Score}`;
TimeEl.innerText = `Time: ${Time}`;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let intervalId = null;
let timeIntervalId = null;
let food  = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};

const blocks = [];
const snake = [{
    x:1, y:3
},
];

let direction = 'right';


for(let row = 0; row < rows; row++) {
    for(let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add('block');
    board.appendChild(block);
    block.innerText = '';
    blocks[`${row}-${col}`] = block;
}}

function render(){
    // Remove 'fill' and 'food' classes from all blocks
    for(let row = 0; row < rows; row++) {
        for(let col = 0; col < cols; col++) {
            const block = blocks[`${row}-${col}`];
            if (block) {
                block.classList.remove('fill', 'food');
            }
        }
    }
    // Add 'fill' to snake segments
    snake.forEach(segment => {
        const block = blocks[`${segment.x}-${segment.y}`];
        if (block) {
            block.classList.add('fill');
        }
    });
    // Add 'food' to food block
    const foodBlock = blocks[`${food.x}-${food.y}`];
    if (foodBlock) {
        foodBlock.classList.add('food');
    }
}




function gameLoop() {
    let head = null;
    blocks[`${food.x}-${food.y}`].classList.add('food');
    if(direction === 'left'){
        head = {x: snake[0].x, y: snake[0].y - 1};   
    } else if(direction === 'right'){
        head = {x: snake[0].x, y: snake[0].y + 1};   
    } else if(direction === 'up'){
        head = {x: snake[0].x - 1, y: snake[0].y};   
    } else if(direction === 'down'){
        head = {x: snake[0].x + 1, y: snake[0].y};   
    } 
    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){
        clearInterval(intervalId);
        modal.style.display = 'flex';
        gameOverDiv.style.display = 'flex';
        startGameDiv.style.display = 'none';
        restartBtn.style.display = 'flex';
        return;
    }
    // food consumption check
        // self-collision check
        for (let i = 0; i < snake.length; i++) {
            if (head.x === snake[i].x && head.y === snake[i].y) {
                clearInterval(intervalId);
                modal.style.display = 'flex';
                gameOverDiv.style.display = 'flex';
                startGameDiv.style.display = 'none';
                restartBtn.style.display = 'flex';
                return;
            }
        }
    if(head.x === food.x && head.y === food.y){
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food  = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)}
        blocks[`${food.x}-${food.y}`].classList.add('food')
        Score += 10;
        ScoreEl.innerText = `Score: ${Score}`;
        if (Score > HighScore) {
            HighScore = Score;
            highScoreEl.innerText = `High Score: ${HighScore}`;
            localStorage.setItem('highScore', HighScore.toString());
        }
        snake.unshift(head);
        render();
        return;
    } 
    // Remove 'fill' class from all snake segments before moving
    snake.forEach(segment => {
        if (!segment) return; // Skip if segment is undefined
        const block = blocks[`${segment.x}-${segment.y}`];
        if (block) {
            block.classList.remove('fill');
            blocks[`${food.x}-${food.y}`].classList.remove('food');
        }
    });
    snake.unshift(head);
    snake.pop(); 
    render();
}

startBtn.addEventListener('click', () => {
    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(gameLoop, 500);
    modal.style.display = 'none';
    restartBtn.style.display = 'none';

    // start or restart the time counter
    let seconds = 0;
    if (timeIntervalId) clearInterval(timeIntervalId);
    timeIntervalId = setInterval(() => {
        seconds++;
        const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
        const secs = String(seconds % 60).padStart(2, '0');
        Time = `${mins}-${secs}`;
        TimeEl.innerText = `Time: ${Time}`;
    }, 1000);
});


restartBtn.addEventListener('click',restartGame);

function restartGame(){
    modal.style.display = 'none';
    restartBtn.style.display = 'flex';
    snake.length = 0;
    snake.push({x:1, y:3});
    direction = 'right';
    food  = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};

    Score = 0;
    ScoreEl.innerText = `Score: ${Score}`;
    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(gameLoop, 500);
    render();
}


window.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft'){
        direction = 'left';
    } else if(e.key === 'ArrowRight'){
        direction = 'right';
    }
    else if(e.key === 'ArrowUp'){
        direction = 'up';
    } else if(e.key === 'ArrowDown'){
        direction = 'down';
    }   
} );




