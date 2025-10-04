export default function createUIGameboard(size, id, isVisible) {
  let isActive = false;
  let gameboardDiv = document.createElement("div");

  function createGameboardDiv() {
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
    if (isVisible) {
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
    }

    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        let square = document.querySelector(`#${id} [x='${i}'][y='${j}']`);
        if (hitSquaresMap[i][j]) {
          square.classList.add("hit-square");
        } else {
          square.classList.remove("hit-square");
        }
      }
    }
  }

  function switchActivity() {
    isActive = !isActive;
  }

  function switchVisibility() {
    isVisible = !isVisible;
  }

  function waitForClick() {
    return new Promise((resolve) => {
      gameboardDiv.addEventListener("click", function handler(event) {
        gameboardDiv.removeEventListener("click", handler);
        resolve(event);
      });
    });
  }

  return {
    createGameboardDiv,
    updateGameboard,
    switchActivity,
    switchVisibility,
    waitForClick,
  };
}
