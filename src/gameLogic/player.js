import createGameboard from "./gameboard";
import createShip from "./ship";

function createPlayer() {
  let gameboard = createGameboard();

  function findSquareForShip(shipLength) {
    let isPlacedHorizontally = Math.random() >= 0.5;
    let parallelAxis = Math.round(
      Math.random() * (gameboard.getSize() - shipLength),
    );
    let perpendicularAxis = Math.round(
      Math.random() * (gameboard.getSize() - 1),
    );
    let x, y;
    if (isPlacedHorizontally) {
      x = parallelAxis;
      y = perpendicularAxis;
    } else {
      x = perpendicularAxis;
      y = parallelAxis;
    }
    return [x, y, isPlacedHorizontally];
  }

  function findSquaresNearShip(shipCoordinates) {
    let squaresNearShip = [];

    for (let shipCoordinate of shipCoordinates) {
      let topLeftSquare = { x: shipCoordinate.x - 1, y: shipCoordinate.y - 1 };
      for (let i = topLeftSquare.x; i < topLeftSquare.x + 3; i++) {
        for (let j = topLeftSquare.y; j < topLeftSquare.y + 3; j++) {
          let currentSquare = { x: i, y: j };
          if (
            i >= 0 &&
            i < gameboard.getSize() &&
            j >= 0 &&
            j < gameboard.getSize()
          ) {
            let isSquareFree = true;
            for (let coordinate of [...squaresNearShip, ...shipCoordinates])
              if (coordinate.x === i && coordinate.y === j)
                isSquareFree = false;
            if (isSquareFree) {
              squaresNearShip.push(currentSquare);
            }
          }
        }
      }
    }
    return squaresNearShip;
  }

  function randomizeShipsPlacement(shipsLengths) {
    let reservedSquares = [];
    for (let length of shipsLengths) {
      let isShipPlacementOk, x, y, isPlacedHorizontally, shipCoordinates;
      do {
        isShipPlacementOk = true;
        [x, y, isPlacedHorizontally] = findSquareForShip(length);
        let shipObject = createShip(length, isPlacedHorizontally);
        shipCoordinates = shipObject.calculateCoordinates(x, y);
        for (let shipCoordinate of shipCoordinates) {
          for (let reservedSquare of reservedSquares) {
            if (
              shipCoordinate.x === reservedSquare.x &&
              shipCoordinate.y === reservedSquare.y
            )
              isShipPlacementOk = false;
          }
        }
      } while (!isShipPlacementOk);

      for (let shipCoordinate of shipCoordinates) {
        reservedSquares.push(shipCoordinate);
      }

      for (let coordinate of findSquaresNearShip(shipCoordinates)) {
        reservedSquares.push(coordinate);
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
