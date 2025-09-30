import createUIGameboard from "./DOM/gameboardUI";
import { createComputerPlayer, createHumanPlayer } from "./gameLogic/player";

export default function createDOMController(gameboardSize) {
  const container = document.querySelector(".container")

  let computerGameboardUI = createUIGameboard(gameboardSize, "computer-gameboard");
  container.appendChild(computerGameboardUI.createGameboardDiv())
  let computerPlayer = createComputerPlayer(gameboardSize);
  let humanPlayer = createHumanPlayer(gameboardSize);

  let shipsLengths = [1, 1, 2, 2, 3, 3,4];

  function startGame() {
    computerPlayer.randomizeShipsPlacement(shipsLengths);
    computerGameboardUI.updateGameboard(
      computerPlayer.gameboard.getShipInfo(),
      computerPlayer.gameboard.getHitSquaresMap(),
      gameboardSize,
    );
  }

  startGame();
}
