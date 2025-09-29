export default function createGameboardDiv(size) {
  let gameboardDiv = document.createElement("div");
  gameboardDiv.setAttribute("class", "gameboard");
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      let square = document.createElement("div");
      square.setAttribute("x", i);
      square.setAttribute("y", j);
      square.setAttribute("class","square")
      gameboardDiv.appendChild(square);
    }
  }
  return gameboardDiv;
}
