export default function createShip(length, isPlacedHorizontally) {
  let hitpoints = length;
  function hit() {
    if (hitpoints > 0) hitpoints--;
  }
  function isSunk() {
    return hitpoints > 0 ? false : true;
  }
  
  return { hit, isSunk, isPlacedHorizontally, length};
}
