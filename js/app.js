/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

/*---------------------------- Variables (state) ----------------------------*/

let board;
let turn;
let winner;
let tie;

/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.querySelector('#message');
const resetButtonEl = document.querySelector('#resetButton');

/*-------------------------------- Functions --------------------------------*/

function init() {
  board = ['', '', '', '', '', '', '', '', ''];
  turn = '❌';
  winner = false;
  tie = false;
  render();
};
init();

function render() {
  updateBoard();
  updateMessage();
};

function updateBoard() {
  board.forEach((value, index) => {
    if (value === '❌') {
      squareEls[index].textContent = '❌';
    } else if (value === '⭕') {
      squareEls[index].textContent = '⭕';
    } else {
      squareEls[index].textContent = '';
    }
  });
};

function updateMessage() {
  if (!winner && !tie) {
    if (turn === '❌') {
      messageEl.textContent = "It's ❌ turn ";
    } else {
      messageEl.textContent = "It's ⭕ turn";
    }
  } else if (!winner && tie) {
    messageEl.textContent = 'Tie game 👏';
  } else {
    if (turn === '❌') {
      messageEl.textContent = '❌ wins 🥳';
    } else {
      messageEl.textContent = '⭕ wins 🥳';
    }
  }
};

function handleClick(event) {
  const squareIndex = parseInt(event.target.id);
  const squareIsFull = board[squareIndex] !== '';
  if (squareIsFull || winner) {
    return;
  }
  placePiece(squareIndex);
  checkForWinner();
  checkForTie();
  switchPlayerTurn();
  render();
};

function placePiece(index) {
  board[index] = turn;
};

function checkForWinner() {
  winningCombos.forEach(combo => {
    const [a, b, c] = combo;
    if (
      board[a] !== '' &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      winner = true;
    }
  });
}

function checkForTie() {
  if (winner) return;
  if (!board.includes('')) {
    tie = true;
  }
  }

function switchPlayerTurn() {
  if (winner) {
    return;
  }
  if (turn === '❌') {
    turn = '⭕';
  } else {
    turn = '❌';
  }
};
/*----------------------------- Event Listeners -----------------------------*/

squareEls.forEach(square => {
  square.addEventListener('click', handleClick);
});

resetButtonEl.addEventListener('click', init);

