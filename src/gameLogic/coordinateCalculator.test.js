import {
  areCoordinatesTheSame,
  isCoordinateInSet,
  findNearestCoordinates,
  isCoordinateOnGameboard,
} from "./coordinateCalculator";

test("compare coordinates", () => {
  expect(areCoordinatesTheSame({ x: 1, y: 2 }, { x: 1, y: 2 })).toBe(true);
  expect(areCoordinatesTheSame({ x: 1, y: 2 }, { x: 3, y: 2 })).toBe(false);
});

test("find if coordinate is in set", () => {
  expect(
    isCoordinateInSet({ x: 1, y: 2 }, [
      { x: 2, y: 2 },
      { x: 3, y: 2 },
      { x: 1, y: 2 },
    ]),
  ).toBe(true);
  expect(
    isCoordinateInSet({ x: 1, y: 2 }, [
      { x: 2, y: 2 },
      { x: 3, y: 2 },
      { x: 1, y: 3 },
    ]),
  ).toBe(false);
});

test("find nearest coordinates", () => {
  expect(findNearestCoordinates({ x: 1, y: 2 })).toEqual([
    { x: 0, y: 1 },
    { x: 0, y: 2 },
    { x: 0, y: 3 },
    { x: 1, y: 1 },
    { x: 1, y: 3 },
    { x: 2, y: 1 },
    { x: 2, y: 2 },
    { x: 2, y: 3 },
  ]);

  expect(findNearestCoordinates({ x: 0, y: 5 })).toEqual([
    { x: -1, y: 4 },
    { x: -1, y: 5 },
    { x: -1, y: 6 },
    { x: 0, y: 4 },
    { x: 0, y: 6 },
    { x: 1, y: 4 },
    { x: 1, y: 5 },
    { x: 1, y: 6 },
  ]);
});

test("is coordinate on gameboard", () => {
  expect(isCoordinateOnGameboard({ x: 1, y: 2 }, 1)).toBe(false);
  expect(isCoordinateOnGameboard({ x: 0, y: 0 }, 1)).toBe(true);
  expect(isCoordinateOnGameboard({ x: 0, y: 1 }, 2)).toBe(true);
});