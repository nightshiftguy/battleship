export default function createMoveShipsButton() {
  let isEnabled = true;
  const moveShipsButton = document.createElement("button");
  moveShipsButton.textContent = "Move ships";
  function getButton() {
    return moveShipsButton;
  }
  function clickListener(handler) {
    if (isEnabled) {
      moveShipsButton.addEventListener("click", handler);
    }
  }

  function enable() {
    isEnabled = true;
    moveShipsButton.setAttribute("style", "visibility: visible;");
  }

  function disable() {
    isEnabled = false;
    moveShipsButton.setAttribute("style", "visibility: hidden;");
  }

  return { getButton, clickListener, enable, disable };
}
