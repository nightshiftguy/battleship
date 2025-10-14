import { isCoordinateInSet } from "../gameLogic/coordinateCalculator";

export default function createUIGameboard(
  size,
  id,
  isVisible,
  name,
  isActiveCallback,
) {
  let gameboardContainer = document.createElement("div");

  let gameboardName = document.createElement("h2");
  gameboardName.textContent = name + ":";
  gameboardContainer.appendChild(gameboardName);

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

        square.addEventListener("mouseenter", (event) => {
          if (!isVisible && isActiveCallback()) {
            event.target.classList.add("hover-avaliable");
          }
        });
        square.addEventListener("mouseleave", (event) => {
          event.target.classList.remove("hover-avaliable");
        });

        gameboardDiv.appendChild(square);
      }
    }
    gameboardContainer.appendChild(gameboardDiv);

    return gameboardContainer;
  }

  function updateGameboard(ships, hitSquaresMap, size) {
    let shipCoordinates = [];
    ships.forEach((shipInfo) => {
      shipCoordinates.push(
        ...shipInfo.ship.calculateCoordinates(shipInfo.x, shipInfo.y),
      );
    });

    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        let square = document.querySelector(
          `#${id} [data-x='${i}'][data-y='${j}']`,
        );
        if (isVisible && isCoordinateInSet({ x: i, y: j }, shipCoordinates)) {
          square.classList.add("ship-square");
        } else {
          square.classList.remove("ship-square");
        }

        //showing hit ship on opponent's gameboard
        if (
          !isVisible &&
          isCoordinateInSet({ x: i, y: j }, shipCoordinates) &&
          hitSquaresMap[i][j]
        ) {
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
    gameboardDiv.addEventListener("click", handler);
  }

  return {
    createGameboardDiv,
    updateGameboard,
    switchVisibility,
    clickListener,
  };
}
