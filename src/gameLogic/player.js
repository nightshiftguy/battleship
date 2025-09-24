import createGameboard from "./gameboard";

function createPlayer() {
  let gameboard = createGameboard();
  return { gameboard };
}

function createComputerPlayer() {
  const { gameboard } = createPlayer();
  return { gameboard };
}

function createHumanPlayer() {
  const { gameboard } = createPlayer();
  return { gameboard };
}
