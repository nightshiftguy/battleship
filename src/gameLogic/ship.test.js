import createShip from "./ship";
test("happy path", () => {
  let ship = createShip(2, true);
  ship.hit();
  expect(ship.isSunk()).toBe(false);
});

test("destroying ship", () => {
  let ship1 = createShip(2, true);
  ship1.hit();
  ship1.hit();
  expect(ship1.isSunk()).toBe(true);
});

test("ship orientation", () => {
  let ship = createShip(2, true);
  expect(ship.getIsPlacedHorizontally()).toBe(true);
});
