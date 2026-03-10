let cells = document.querySelectorAll(".cell");
let resetButton = document.getElementById("reset-button");

let turnO = true;

const checkWin = () => {
  let winConditions = [
    [0, 1, 2], // Row 1
    [3, 4, 5], // Row 2
    [6, 7, 8], // Row 3
    [0, 3, 6], // Column 1
    [1, 4, 7], // Column 2
    [2, 5, 8], // Column 3
    [0, 4, 8], // Diagonal 1
    [2, 4, 6], // Diagonal 2
  ];

  for (let condition of winConditions) {
    console.log(`Checking win condition: ${condition}`);
    let [a, b, c] = condition;
    if (
      cells[a].innerText &&
      cells[a].innerText === cells[b].innerText &&
      cells[a].innerText === cells[c].innerText
    ) {
      setTimeout(() => {
        alert(`${cells[a].innerText} wins!`);
        resetGame();
      }, 100);
      return;
    }
  }
};

cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    if (cell.innerText === "") {
      cell.innerText = turnO ? "O" : "X";
      console.log(`${cell.innerHTML} entered in cell`);
      cell.disabled = true;
      turnO = !turnO;
    }
    checkWin();
  });
});

const resetGame = () => {
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
  });
  turnO = true;
};

resetButton.addEventListener("click", resetGame);
