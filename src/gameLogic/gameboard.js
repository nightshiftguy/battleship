import createShip from "./ship";

export default function createGameboard(size = 10) {
  let gameboard = [];
  for (let i = 0; i < size; i++) {
    let row = [];
    for (let j = 0; j < size; j++) {
      row.push(false);
    }
    gameboard.push(row);
  }

  let ships = [];

  function placeShip(x, y, length, isPlacedHorizontally) {
    ships.push({ x, y, ship: createShip(length, isPlacedHorizontally) });
  }

  function retrieveAttack(x, y) {
    if (!gameboard[x][y]) {
      gameboard[x][y] = true;
      for (let shipInfo of ships) {
        let shipCoordinates = shipInfo.ship.calculateCoordinates(
          shipInfo.x,
          shipInfo.y,
        );
        for (let shipCoordinate of shipCoordinates) {
          if (shipCoordinate.x === x && shipCoordinate.y === y) {
            shipInfo.ship.hit();
          }
        }
      }
    }
  }

  function areAllShipsSunk() {
    for (let shipInfo of ships) {
      if (!shipInfo.ship.isSunk()) {
        return false;
      }
    }
    return true;
  }

  function getSize() {
    return size;
  }

  function getShipInfo() {
    return ships;
  }

  function getHitSquaresMap() {
    return gameboard;
  }

  function reset() {
    gameboard = [];
    for (let i = 0; i < size; i++) {
      let row = [];
      for (let j = 0; j < size; j++) {
        row.push(false);
      }
      gameboard.push(row);
    }

    ships = [];
  }
  return {
    placeShip,
    retrieveAttack,
    areAllShipsSunk,
    getSize,
    getShipInfo,
    getHitSquaresMap,
    reset
  };
}
