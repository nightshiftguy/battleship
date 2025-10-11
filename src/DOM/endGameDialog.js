export default function createEndGameDialog() {
  let dialog = document.createElement("dialog");
  dialog.setAttribute("class", "end-game-dialog");

  let messageText = document.createElement("p");
  let restartButton = document.createElement("button");
  restartButton.textContent = "restart game";

  dialog.appendChild(messageText);
  dialog.appendChild(restartButton);

  function clickListener(handler) {
    restartButton.addEventListener("click", () => {
      dialog.setAttribute("style", "display:none");
      handler();
    });
  }

  function appear(winner) {
    dialog.setAttribute("style", "display: block");
    messageText.textContent = winner+" wins game!";
  }

  function getDialog(){
    return dialog;
  }

  return { getDialog, clickListener, appear };
}
