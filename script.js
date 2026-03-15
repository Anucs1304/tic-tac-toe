// GAMEBOARD MODULE
const Gameboard = (() => {
  let board = ["", "", "", "", "", "", "", "", ""];

  const getBoard = () => board;

  const setCell = (index, marker) => {
    if (board[index] === "") {
      board[index] = marker;
      return true;
    }
    return false;
  };

  const reset = () => {
    board = ["", "", "", "", "", "", "", "", ""];
  };

  return { getBoard, setCell, reset };
})();

// PLAYER FACTORY
const Player = (name, marker) => {
  return { name, marker };
};

// GAME CONTROLLER MODULE
const GameController = (() => {
  let player1;
  let player2;
  let currentPlayer;
  let gameOver = false;

  const start = (name1, name2) => {
    player1 = Player(name1 || "Player 1", "X");
    player2 = Player(name2 || "Player 2", "O");
    currentPlayer = player1;
    gameOver = false;
    Gameboard.reset();
    DisplayController.render();
    DisplayController.setMessage(`${currentPlayer.name}'s turn`);
  };

  const playRound = (index) => {
    if (gameOver) return;

    if (Gameboard.setCell(index, currentPlayer.marker)) {
      DisplayController.render();

      if (checkWin(Gameboard.getBoard(), currentPlayer.marker)) {
        DisplayController.setMessage(`${currentPlayer.name} wins!`);
        gameOver = true;
        return;
      }

      if (Gameboard.getBoard().every(cell => cell !== "")) {
        DisplayController.setMessage("It's a tie!");
        gameOver = true;
        return;
      }

      currentPlayer = currentPlayer === player1 ? player2 : player1;
      DisplayController.setMessage(`${currentPlayer.name}'s turn`);
    }
  };

  const checkWin = (board, marker) => {
    const wins = [
      [0,1,2], [3,4,5], [6,7,8], // rows
      [0,3,6], [1,4,7], [2,5,8], // cols
      [0,4,8], [2,4,6]           // diagonals
    ];
    return wins.some(combo => combo.every(i => board[i] === marker));
  };

  return { start, playRound };
})();

// DISPLAY CONTROLLER MODULE
const DisplayController = (() => {
  const boardDiv = document.querySelector(".board");
  const messageDiv = document.querySelector("#message");

  const render = () => {
    boardDiv.innerHTML = "";
    Gameboard.getBoard().forEach((cell, index) => {
      const div = document.createElement("div");
      div.classList.add("cell");
      div.textContent = cell;
      div.addEventListener("click", () => GameController.playRound(index));
      boardDiv.appendChild(div);
    });
  };

  const setMessage = (msg) => {
    messageDiv.textContent = msg;
  };

  return { render, setMessage };
})();

// EVENT LISTENERS
document.querySelector("#startBtn").addEventListener("click", () => {
  const name1 = document.querySelector("#player1").value;
  const name2 = document.querySelector("#player2").value;
  GameController.start(name1, name2);
});

document.querySelector("#restartBtn").addEventListener("click", () => {
  const name1 = document.querySelector("#player1").value;
  const name2 = document.querySelector("#player2").value;
  GameController.start(name1, name2);
});
