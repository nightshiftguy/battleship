import createGameboardDiv from "./DOM/gameboardDiv";
import { createComputerPlayer, createHumanPlayer } from "./gameLogic/player";

export default function createDOMController(gameboardSize) {
  const container = document.querySelector(".container")

  let gameboardDiv1 = createGameboardDiv(gameboardSize);
  container.appendChild(gameboardDiv1)
  let computerPlayer = createComputerPlayer(gameboardSize);
  let humanPlayer = createHumanPlayer(gameboardSize);

  let shipsLengths = [1, 1, 2, 2, 3, 3,4];

  function updateGameboard(ships, hitSquaresMap, size) {
    ships.forEach((shipInfo) => {
      let shipCoordinates = shipInfo.ship.calculateCoordinates(
        shipInfo.x,
        shipInfo.y,
      );
      for (let shipCoordinate of shipCoordinates) {
        let square = document.querySelector(
          `[x='${shipCoordinate.x}'][y='${shipCoordinate.y}']`,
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

  function startGame() {
    computerPlayer.randomizeShipsPlacement(shipsLengths);
    updateGameboard(
      computerPlayer.gameboard.getShipInfo(),
      computerPlayer.gameboard.getHitSquaresMap(),
      gameboardSize,
    );
    container.appendChild(gameboardDiv1);
  }

  startGame();
}
