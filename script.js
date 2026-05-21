const cells = Array.from(document.querySelectorAll(".cell"));
const statusText = document.querySelector("#status");
const resetRoundButton = document.querySelector("#reset-round");
const newMatchButton = document.querySelector("#new-match");
const scoreX = document.querySelector("#score-x");
const scoreO = document.querySelector("#score-o");
const scoreDraw = document.querySelector("#score-draw");
const playerCards = Array.from(document.querySelectorAll("[data-player-card]"));

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;
let scores = {
  X: 0,
  O: 0,
  draw: 0,
};

function updateStatus(message) {
  statusText.textContent = message;
}

function updateScoreboard() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraw.textContent = scores.draw;

  playerCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.playerCard === currentPlayer && !gameOver);
  });
}

function findWinningLine() {
  return winningLines.find((line) => {
    const [a, b, c] = line;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function finishGame(winningLine) {
  gameOver = true;

  if (winningLine) {
    scores[currentPlayer] += 1;
    winningLine.forEach((index) => cells[index].classList.add("win"));
    updateStatus(`Player ${currentPlayer} wins!`);
  } else {
    scores.draw += 1;
    updateStatus("It's a draw!");
  }

  cells.forEach((cell) => {
    cell.disabled = true;
  });

  updateScoreboard();
}

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus(`Player ${currentPlayer}'s turn`);
  updateScoreboard();
}

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = cells.indexOf(cell);

  if (board[index] || gameOver) {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;

  const winningLine = findWinningLine();
  const boardFull = board.every(Boolean);

  if (winningLine) {
    finishGame(winningLine);
    return;
  }

  if (boardFull) {
    finishGame(null);
    return;
  }

  switchPlayer();
}

function resetRound() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("x", "o", "win");
  });

  updateStatus("Player X's turn");
  updateScoreboard();
}

function newMatch() {
  scores = {
    X: 0,
    O: 0,
    draw: 0,
  };
  resetRound();
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

resetRoundButton.addEventListener("click", resetRound);
newMatchButton.addEventListener("click", newMatch);
updateScoreboard();
