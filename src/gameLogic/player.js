import createGameboard from "./gameboard";
import createShip from "./ship";
import {
  isCoordinateInSet,
  findNearestCoordinates,
  isCoordinateOnGameboard,
} from "./coordinateCalculator";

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
      let nearestCoordinates = findNearestCoordinates(shipCoordinate);
      nearestCoordinates
        .filter(
          (coordinate) =>
            !isCoordinateInSet(coordinate, [
              ...squaresNearShip,
              ...shipCoordinates,
            ]) && isCoordinateOnGameboard(coordinate, gameboard.getSize()),
        )
        .forEach((coordinate) => squaresNearShip.push(coordinate));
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
          if (isCoordinateInSet(shipCoordinate, reservedSquares))
            isShipPlacementOk = false;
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

  function attackRandomShip(hitSquaresMap) {
    let coordinate = { x: null, y: null };
    let freeCoordinates = [];

    for (let i = 0; i < gameboard.getSize(); i++) {
      for (let j = 0; j < gameboard.getSize(); j++) {
        if (hitSquaresMap[i][j] === false) {
          freeCoordinates.push({ x: i, y: j });
        }
      }
    }

    coordinate =
      freeCoordinates[Math.round(Math.random() * (freeCoordinates.length - 1))];

    return coordinate;
  }
  return { gameboard, randomizeShipsPlacement, attackRandomShip };
}

function createHumanPlayer() {
  const { gameboard, randomizeShipsPlacement } = createPlayer();
  return { gameboard, randomizeShipsPlacement };
}

export { createPlayer, createComputerPlayer, createHumanPlayer };
