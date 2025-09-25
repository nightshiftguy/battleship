export default function createShip(length, isPlacedHorizontally) {
  let hitpoints = length;
  function hit() {
    if (hitpoints > 0) hitpoints--;
  }
  function isSunk() {
    return hitpoints > 0 ? false : true;
  }
  function getIsPlacedHorizontally() {
    return isPlacedHorizontally;
  }
  function getLength() {
    return length;
  }
  function calculateCoordinates(x, y) {
    let coordinates = [];
    for (let i = 0; i < length; i++) {
      if (isPlacedHorizontally) {
        coordinates.push({ x: x + i, y });
      } else {
        coordinates.push({ x, y: y + i });
      }
    }
    return coordinates;
  }
  return {
    hit,
    isSunk,
    getIsPlacedHorizontally,
    getLength,
    calculateCoordinates,
  };
}
