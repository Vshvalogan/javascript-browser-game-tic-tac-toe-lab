/*-------------------------------- Constants --------------------------------*/

/*---------------------------- Variables (state) ----------------------------*/
// let count = 0;
let turn = "X"; // "O"
/*------------------------ Cached Element References ------------------------*/

const squares = document.querySelectorAll("div");
console.log(squares);

/*-------------------------------- Functions --------------------------------*/
const switchTurn = () => {
  if (turn === "X") {
    turn = "O";
  } else {
    turn = "X";
  }
};

function checkWin() {
  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  for (let i = 0; i < winningCombos.length; i++) {
    const [a, b, c] = winningCombos[i];
    if (
      squares[a].textContent !== "" &&
      squares[a].textContent === squares[b].textContent &&
      squares[a].textContent === squares[c].textContent
    ) {
      document.getElementById("message").textContent = `${squares[a].textContent} win`;
      return;
    }
  }
  // console.log(win);
}
// console.log("win", checkWin());
/*----------------------------- Event Listeners -----------------------------*/
const handleClick = (i) => {
  const isAlreadyClicked = squares[i].textContent !== "";
  if (isAlreadyClicked) {
    return;
  }

  squares[i].textContent = turn;
  switchTurn();
  checkWin();
};

for (let i = 0; i < squares.length; i++) {
  squares[i].addEventListener("click", () => handleClick(i));
}
