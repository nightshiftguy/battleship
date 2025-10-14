import createEndGameDialog from "./DOM/endGameDialog";
import createUIGameboard from "./DOM/gameboardUI";
import createMoveShipsButton from "./DOM/moveShipsButton";
import { createComputerPlayer, createHumanPlayer } from "./gameLogic/player";

export default function createDOMController(gameboardSize) {
  const container = document.querySelector(".container");
  const endGameDialog = createEndGameDialog();

  let humanPlayer = createHumanPlayer(gameboardSize);
  let humanGameboardUI = createUIGameboard(
    gameboardSize,
    "human-gameboard",
    true,
    "Your gameboard",
    ()=> whosTurn==="computer"
  );

  let moveShipsButton = createMoveShipsButton();
  moveShipsButton.clickListener(() => {
    humanPlayer.gameboard.reset();
    humanPlayer.randomizeShipsPlacement(shipsLengths);
    humanGameboardUI.updateGameboard(
      humanPlayer.gameboard.getShipInfo(),
      humanPlayer.gameboard.getHitSquaresMap(),
      gameboardSize,
    );
  });

  let computerPlayer = createComputerPlayer(gameboardSize);
  let computerGameboardUI = createUIGameboard(
    gameboardSize,
    "computer-gameboard",
    false,
    "Computer's gameboard",
    ()=> whosTurn==="human"
  );

  let shipsLengths = [1, 1, 2, 2, 3];
  let whosTurn, winner;

  function startGame() {
    whosTurn = "human";

    humanPlayer.gameboard.reset();
    computerPlayer.gameboard.reset();

    humanPlayer.randomizeShipsPlacement(shipsLengths);
    humanGameboardUI.updateGameboard(
      humanPlayer.gameboard.getShipInfo(),
      humanPlayer.gameboard.getHitSquaresMap(),
      gameboardSize,
    );

    computerPlayer.randomizeShipsPlacement(shipsLengths);
    computerGameboardUI.updateGameboard(
      computerPlayer.gameboard.getShipInfo(),
      computerPlayer.gameboard.getHitSquaresMap(),
      gameboardSize,
    );

    moveShipsButton.enable();
  }

  function validateAttack(coordinate, gameboard) {
    if (isNaN(coordinate.x) || isNaN(coordinate.y)) return;
    let hitSquaresMap = gameboard.getHitSquaresMap();
    return !hitSquaresMap[coordinate.x][coordinate.y];
  }

  function attackHumanBoard(attackCoordinate) {
    if (whosTurn !== "computer") return;

    humanPlayer.gameboard.retrieveAttack(
      attackCoordinate.x,
      attackCoordinate.y,
    );

    humanGameboardUI.updateGameboard(
      humanPlayer.gameboard.getShipInfo(),
      humanPlayer.gameboard.getHitSquaresMap(),
      gameboardSize,
    );

    if (humanPlayer.gameboard.areAllShipsSunk()) {
      winner = whosTurn;
      whosTurn = null;
      endGameDialog.appear(winner);
    } else {
      whosTurn = "human";
    }
  }

  function attackComputerBoard(event) {
    if (whosTurn !== "human") return;

    let attackCoordinate = {
      x: parseInt(event.target.dataset.x),
      y: parseInt(event.target.dataset.y),
    };

    if (!validateAttack(attackCoordinate, computerPlayer.gameboard)) return;

    moveShipsButton.disable();
    computerPlayer.gameboard.retrieveAttack(
      attackCoordinate.x,
      attackCoordinate.y,
    );

    computerGameboardUI.updateGameboard(
      computerPlayer.gameboard.getShipInfo(),
      computerPlayer.gameboard.getHitSquaresMap(),
      gameboardSize,
    );

    if (computerPlayer.gameboard.areAllShipsSunk()) {
      winner = whosTurn;
      whosTurn = null;
      endGameDialog.appear(winner);
    } else {
      whosTurn = "computer";
      attackHumanBoard(
        computerPlayer.attackRandomShip(
          humanPlayer.gameboard.getHitSquaresMap(),
        ),
      );
    }
  }

  container.appendChild(endGameDialog.getDialog());
  const humanGameboardDiv = humanGameboardUI.createGameboardDiv();
  humanGameboardDiv.appendChild(moveShipsButton.getButton());
  container.appendChild(humanGameboardDiv);
  container.appendChild(computerGameboardUI.createGameboardDiv());

  endGameDialog.clickListener(startGame);
  computerGameboardUI.clickListener(attackComputerBoard);

  startGame();
}
