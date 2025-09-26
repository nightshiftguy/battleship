import createGameboard from "./gameboard";

function createPlayer() {
  let gameboard = createGameboard();
  function randomizeShipsPlacement(shipsLengths) {
    for (let length of shipsLengths) {
      let isPlacedHorizontally = Math.random() >= 0.5;
      let parallelAxis = Math.random() * (gameboard.getSize() - length + 1);
      let perpendicularAxis = Math.random() * gameboard.getSize();
      let x, y;
      if (isPlacedHorizontally) {
        x = parallelAxis;
        y = perpendicularAxis;
      } else {
        x = perpendicularAxis;
        y = parallelAxis;
      }
      gameboard.placeShip(x, y, length, isPlacedHorizontally);
    }
  }
  return { gameboard, randomizeShipsPlacement };
}

function createComputerPlayer() {
  const { gameboard, randomizeShipsPlacement } = createPlayer();
  return { gameboard, randomizeShipsPlacement };
}

function createHumanPlayer() {
  const { gameboard, randomizeShipsPlacement } = createPlayer();
  return { gameboard, randomizeShipsPlacement };
}

export { createPlayer, createComputerPlayer, createHumanPlayer };
