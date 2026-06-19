const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let board = [
  [" ", " ", " "],
  [" ", " ", " "],
  [" ", " ", " "]
];

function printBoard() {
  console.log("\n");
  console.log("  0   1   2");

  for(let i = 0; i < 3; i++) {
    console.log(
      i + " " +
      board[i][0] + " | " +
      board[i][1] + " | " +
      board[i][2]
    );

    if(i < 2) {
      console.log(" ---+---+---");
    }
  }

  console.log("\n");
}

function checkWinner(player) {
  for (let i = 0; i < 3; i++) {
    if (
      board[i][0] === player &&
      board[i][1] === player &&
      board[i][2] === player
    ) return true;

    if (
      board[0][i] === player &&
      board[1][i] === player &&
      board[2][i] === player
    ) return true;
  }

  if (
    (board[0][0] === player &&
      board[1][1] === player &&
      board[2][2] === player) ||
    (board[0][2] === player &&
      board[1][1] === player &&
      board[2][0] === player)
  ) return true;

  return false;
}

function isBoardFull() {
  return board.flat().every(cell => cell !== " ");
}

function computerMove() {

  // Try to win
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {

      if (board[r][c] === " ") {

        board[r][c] = "O";

        if (checkWinner("O")) return;

        board[r][c] = " ";
      }
    }
  }

  // Block player
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {

      if (board[r][c] === " ") {

        board[r][c] = "X";

        if (checkWinner("X")) {
          board[r][c] = "O";
          return;
        }

        board[r][c] = " ";
      }
    }
  }

  // Take center
  if (board[1][1] === " ") {
    board[1][1] = "O";
    return;
  }

  // Random move
  let empty = [];

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (board[r][c] === " ") {
        empty.push([r, c]);
      }
    }
  }

  const [r, c] =
    empty[Math.floor(Math.random() * empty.length)];

  board[r][c] = "O";
}

function playerTurn() {

  printBoard();

  rl.question(
    "Enter row and column (0-2) separated by space: ",
    input => {

      let [row, col] = input.split(" ").map(Number);

      if (
        row < 0 || row > 2 ||
        col < 0 || col > 2 ||
        board[row][col] !== " "
      ) {
        console.log("Invalid move!");
        return playerTurn();
      }

      board[row][col] = "X";

      if (checkWinner("X")) {
        printBoard();
        console.log("🎉 You Win!");
        rl.close();
        return;
      }

      if (isBoardFull()) {
        printBoard();
        console.log("🤝 Draw!");
        rl.close();
        return;
      }

      computerMove();

      if (checkWinner("O")) {
        printBoard();
        console.log("💻 Computer Wins!");
        rl.close();
        return;
      }

      if (isBoardFull()) {
        printBoard();
        console.log("🤝 Draw!");
        rl.close();
        return;
      }

      playerTurn();
    }
  );
}

console.log("=== TIC TAC TOE AI ===");
playerTurn();