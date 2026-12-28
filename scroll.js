// ---------- Slide the Services photos into the centre as you scroll ----------
// Each photo starts to one side and smaller. The further up the screen it
// moves, the closer it gets to the centre. style.css does the actual moving.
const showcaseItems = document.querySelectorAll(".showcase li");
let waiting = false;

function movePhotos() {
  waiting = false;
  const screenHeight = window.innerHeight;

  showcaseItems.forEach((item) => {
    // 1 when the item is at the bottom of the screen, 0 once it's a third of the way down.
    const top = item.getBoundingClientRect().top;
    const away = (top - screenHeight * 0.3) / (screenHeight * 0.7);
    item.style.setProperty("--away", Math.min(1, Math.max(0, away)).toFixed(3));
  });
}

// Scrolling fires very often, so only update once per screen refresh.
function queueMove() {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(movePhotos);
}

window.addEventListener("scroll", queueMove, { passive: true });
window.addEventListener("resize", queueMove);
movePhotos();
