function areCoordinatesTheSame(coordinateA, coordinateB) {
  return coordinateA.x === coordinateB.x && coordinateA.y === coordinateB.y;
}

function isCoordinateInSet(coordinateA, set) {
  for (let coordinateB of set) {
    if (areCoordinatesTheSame(coordinateA, coordinateB)) return true;
  }
  return false;
}

function findNearestCoordinates(coordinate) {
  let nearestCoordinates = [];
  for (let i = -1; i < 2; i++) {
    for (let j = -1; j < 2; j++) {
      if (i === 0 && j == 0) continue;
      nearestCoordinates.push({ x: coordinate.x + i, y: coordinate.y + j });
    }
  }
  return nearestCoordinates;
}

function isCoordinateOnGameboard(coordinate, gameboardSize) {
  return (
    coordinate.x >= 0 &&
    coordinate.y >= 0 &&
    coordinate.x < gameboardSize &&
    coordinate.y < gameboardSize
  );
}

export {
  areCoordinatesTheSame,
  isCoordinateInSet,
  findNearestCoordinates,
  isCoordinateOnGameboard,
};
