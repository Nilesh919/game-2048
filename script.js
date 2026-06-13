const container = document.getElementById("grid-container");

let board = Array(16).fill(0);

// generate two random tiles
function init() {
  addRandom();
  addRandom();
  render();
}

function addRandom() {
  let empty = board.map((v, i) => v === 0 ? i : null).filter(v => v !== null);
  let index = empty[Math.floor(Math.random() * empty.length)];
  board[index] = Math.random() > 0.5 ? 2 : 4;
}

function render() {
  container.innerHTML = "";
  board.forEach(val => {
    let div = document.createElement("div");
    div.className = "tile";
    div.innerText = val === 0 ? "" : val;
    container.appendChild(div);
  });
}

init();
