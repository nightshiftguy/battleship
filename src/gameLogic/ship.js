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
  return { hit, isSunk, getIsPlacedHorizontally, getLength };
}
