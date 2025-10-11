import createGameboard from "./gameboard.js";

test("happy path", () => {
  let gameboard = createGameboard();
  expect(gameboard).toBeDefined();
});

test("shooting but not destroying ships", () => {
  let gameboard1 = createGameboard();
  gameboard1.placeShip(1, 3, 1, true);
  gameboard1.retrieveAttack(1, 5);
  expect(gameboard1.areAllShipsSunk()).toBe(false);
});

test("destroying ship with length 1", () => {
  let gameboard1 = createGameboard();
  gameboard1.placeShip(1, 3, 1, true);
  gameboard1.retrieveAttack(1, 3);
  expect(gameboard1.areAllShipsSunk()).toBe(true);
});

test("destroying ship with length 2", () => {
  let gameboard2 = createGameboard();
  gameboard2.placeShip(1, 3, 2, true);
  gameboard2.retrieveAttack(1, 3);
  gameboard2.retrieveAttack(2, 3);
  expect(gameboard2.areAllShipsSunk()).toBe(true);
});

test("destroying all ships", () => {
  let gameboard2 = createGameboard();
  gameboard2.placeShip(1, 3, 3, true);
  gameboard2.placeShip(4, 4, 2, false);

  gameboard2.retrieveAttack(1, 3);
  gameboard2.retrieveAttack(2, 3);
  gameboard2.retrieveAttack(3, 3);

  gameboard2.retrieveAttack(4, 4);
  gameboard2.retrieveAttack(4, 5);

  expect(gameboard2.areAllShipsSunk()).toBe(true);
});

test("resetting", () => {
  let gameboard2 = createGameboard();
  gameboard2.placeShip(1, 3, 3, true);
  gameboard2.placeShip(4, 4, 2, false);
  gameboard2.reset()

  expect(gameboard2.getShipInfo()).toStrictEqual([]);
  expect(gameboard2.getHitSquaresMap()[1][3]).toBe(false);
});
