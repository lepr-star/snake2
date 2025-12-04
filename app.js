document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector(".grid");
  const scoreDisplay = document.querySelector("span");
  const startBtn = document.querySelector(".start");

  const width = 15;
  const totalCells = width * width;
  let squares = [];

  let snake = [2, 1, 0];
  let direction = 1;
  let appleIndex = 0;
  let score = 0;

  let speed = 0.9;
  let intervalTime = 200;
  let interval;

  function createGrid() {
    grid.innerHTML = "";
    squares = [];

    for (let i = 0; i < totalCells; i++) {
      const cell = document.createElement("div");
      grid.appendChild(cell);
      squares.push(cell);
    }
  }

  createGrid();

  function startGame() {
    clearInterval(interval);
    createGrid();

    snake = [2, 1, 0];
    direction = 1;
    score = 0;
    scoreDisplay.textContent = score;

    snake.forEach(i => squares[i].classList.add("snake"));

    generateApple();

    intervalTime = 200;
    interval = setInterval(move, intervalTime);
  }

  function move() {
    const head = snake[0];

    if (
      (head % width === width - 1 && direction === 1) ||
      (head % width === 0 && direction === -1) ||
      (head + width >= totalCells && direction === width) ||
      (head - width < 0 && direction === -width) ||
      squares[head + direction].classList.contains("snake")
    ) {
      return clearInterval(interval);
    }

    const tail = snake.pop();
    squares[tail].classList.remove("snake");

    const newHead = head + direction;
    snake.unshift(newHead);

    if (squares[newHead].classList.contains("apple")) {
      squares[newHead].classList.remove("apple");
      squares[tail].classList.add("snake");
      snake.push(tail);
      score++;
      scoreDisplay.textContent = score;

      generateApple();

      clearInterval(interval);
      intervalTime *= speed;
      interval = setInterval(move, intervalTime);
    }

    squares[newHead].classList.add("snake");
  }

  function generateApple() {
    do {
      appleIndex = Math.floor(Math.random() * totalCells);
    } while (squares[appleIndex].classList.contains("snake"));

    squares[appleIndex].classList.add("apple");
  }

  function control(e) {
    switch (e.key) {
      case "ArrowRight":
        if (direction !== -1) direction = 1;
        break;

      case "ArrowLeft":
        if (direction !== 1) direction = -1;
        break;

      case "ArrowUp":
        if (direction !== width) direction = -width;
        break;

      case "ArrowDown":
        if (direction !== -width) direction = width;
        break;
    }
  }

  document.addEventListener("keydown", control);
  startBtn.addEventListener("click", startGame);

  // --- BOTÕES PARA CELULAR (agora funcionam) ---
  document.getElementById("up").addEventListener("click", () => {
    if (direction !== width) direction = -width;
  });

  document.getElementById("down").addEventListener("click", () => {
    if (direction !== -width) direction = width;
  });

  document.getElementById("left").addEventListener("click", () => {
    if (direction !== 1) direction = -1;
  });

  document.getElementById("right").addEventListener("click", () => {
    if (direction !== -1) direction = 1;
  });
});


