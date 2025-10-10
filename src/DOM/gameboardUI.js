import { isCoordinateInSet } from "../gameLogic/coordinateCalculator";

export default function createUIGameboard(size, id, isVisible) {
  let gameboardDiv = document.createElement("div");

  function createGameboardDiv() {
    gameboardDiv.setAttribute("class", "gameboard");
    gameboardDiv.setAttribute("id", id);
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        let square = document.createElement("div");
        square.setAttribute("data-x", i);
        square.setAttribute("data-y", j);
        square.setAttribute("class", "square");
        gameboardDiv.appendChild(square);
      }
    }
    return gameboardDiv;
  }

  function updateGameboard(ships, hitSquaresMap, size) {
    let shipCoordinates = [];
    ships.forEach((shipInfo) => {
      shipCoordinates.push(
        ...shipInfo.ship.calculateCoordinates(shipInfo.x, shipInfo.y),
      );
    });
    if (isVisible) {
      for (let shipCoordinate of shipCoordinates) {
        let square = document.querySelector(
          `#${id} [data-x='${shipCoordinate.x}'][data-y='${shipCoordinate.y}']`
        );
        square.classList.add("ship-square");
      }
    }

    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        let square = document.querySelector(`#${id} [data-x='${i}'][data-y='${j}']`);
        if (!isVisible && isCoordinateInSet({ x: i, y: j }, shipCoordinates) && hitSquaresMap[i][j]) {
          square.classList.add("ship-square");
        }
        if (hitSquaresMap[i][j]) {
          square.classList.add("hit-square");
        } else {
          square.classList.remove("hit-square");
        }
      }
    }
  }

  function switchVisibility() {
    isVisible = !isVisible;
  }

  function clickListener(handler) {
      gameboardDiv.addEventListener("click", handler)
  }

  return {
    createGameboardDiv,
    updateGameboard,
    switchVisibility,
    clickListener,
  };
}
