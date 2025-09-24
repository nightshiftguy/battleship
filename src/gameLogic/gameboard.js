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
        let shipCoordinates = [];
        for (let i = 0; i < shipInfo.ship.length; i++) {
          if (shipInfo.ship.isPlacedHorizontally) {
            shipCoordinates.push({ x: shipInfo.x + i, y: shipInfo.y });
          } else {
            shipCoordinates.push({ x: shipInfo.x, y: shipInfo.y + i });
          }
        }
        for (let shipCoordinate of shipCoordinates) {
          if (shipCoordinate.x === x && shipCoordinate.y === y) {
            shipInfo.ship.hit();
            console.log("hit");
          }
        }
      }
    }
  }

  function areAllShipsSunk() {
    for (let shipInfo of ships) {
      console.log(shipInfo.ship.isSunk());
      if (!shipInfo.ship.isSunk()) {
        return false;
      }
    }
    return true;
  }
  return { placeShip, retrieveAttack, areAllShipsSunk };
}
