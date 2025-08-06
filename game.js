const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const box = 20; // mỗi ô vuông 20x20
const canvasSize = 400;

let snake = [{ x: 200, y: 200 }];
let direction = 'RIGHT';
let food = {
  x: Math.floor(Math.random() * (canvasSize / box)) * box,
  y: Math.floor(Math.random() * (canvasSize / box)) * box
};

document.addEventListener('keydown', changeDirection);

function changeDirection(e) {
  if (e.key === 'ArrowUp' && direction !== 'DOWN') direction = 'UP';
  else if (e.key === 'ArrowDown' && direction !== 'UP') direction = 'DOWN';
  else if (e.key === 'ArrowLeft' && direction !== 'RIGHT') direction = 'LEFT';
  else if (e.key === 'ArrowRight' && direction !== 'LEFT') direction = 'RIGHT';
}

function draw() {
  ctx.clearRect(0, 0, canvasSize, canvasSize);

  // Vẽ rắn
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? 'lime' : 'lightgreen';
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  // Vẽ thức ăn
  ctx.fillStyle = 'red';
  ctx.fillRect(food.x, food.y, box, box);

  // Di chuyển rắn
  let head = { x: snake[0].x, y: snake[0].y };

  if (direction === 'UP') head.y -= box;
  else if (direction === 'DOWN') head.y += box;
  else if (direction === 'LEFT') head.x -= box;
  else if (direction === 'RIGHT') head.x += box;

  // Kiểm tra va chạm tường hoặc chính nó
  if (
    head.x < 0 || head.x >= canvasSize ||
    head.y < 0 || head.y >= canvasSize ||
    snake.some((segment, index) => index !== 0 && segment.x === head.x && segment.y === head.y)
  ) {
    clearInterval(game);
    alert('Game Over!');
    return;
  }

  // Ăn thức ăn
  snake.unshift(head);
  if (head.x === food.x && head.y === food.y) {
    food = {
      x: Math.floor(Math.random() * (canvasSize / box)) * box,
      y: Math.floor(Math.random() * (canvasSize / box)) * box
    };
  } else {
    snake.pop();
  }
}

let game = setInterval(draw, 100);
