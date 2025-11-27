const moveRandom = document.querySelector("#move-random");

function move(elm) {
  if (elm instanceof HTMLElement) {
    elm.style.position = "absolute";
    elm.style.top = Math.floor(Math.random() * 90 + 5) + "%";
    elm.style.left = Math.floor(Math.random() * 90 + 5) + "%";
    elm.style.transition = "all 0.3s ease";
  }
}

moveRandom.addEventListener("mousemove", (e) => {
  move(e.target);
});
