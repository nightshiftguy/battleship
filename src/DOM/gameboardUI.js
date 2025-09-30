export default function createUIGameboard(size, id) {
  function createGameboardDiv() {
    let gameboardDiv = document.createElement("div");
    gameboardDiv.setAttribute("class", "gameboard");
    gameboardDiv.setAttribute("id", id);
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        let square = document.createElement("div");
        square.setAttribute("x", i);
        square.setAttribute("y", j);
        square.setAttribute("class", "square");
        gameboardDiv.appendChild(square);
      }
    }
    return gameboardDiv;
  }

  function updateGameboard(ships, hitSquaresMap, size) {
    ships.forEach((shipInfo) => {
      let shipCoordinates = shipInfo.ship.calculateCoordinates(
        shipInfo.x,
        shipInfo.y,
      );
      for (let shipCoordinate of shipCoordinates) {
        let square = document.querySelector(
          `#${id} [x='${shipCoordinate.x}'][y='${shipCoordinate.y}']`,
        );
        square.classList.add("ship-square");
      }
    });
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        let square = document.querySelector(`[x='${i}'][y='${j}']`);
        if (hitSquaresMap[i][j]) {
          square.classList.add("hit-square");
        } else {
          square.classList.remove("hit-square");
        }
      }
    }
  }

  return {createGameboardDiv, updateGameboard}
}
