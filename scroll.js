// ---------- Services: slide each photo into the centre, then hold it there ----------
// This file works out the numbers. style.css does the actual moving and holding.
const showcase = document.querySelector(".showcase");
const showcaseItems = showcase.querySelectorAll("li");
const pageHeader = document.querySelector(".header");
const prefersStill = window.matchMedia("(prefers-reduced-motion: reduce)");
let waiting = false;

// Only hold the services still if every photo and its words fit on the screen.
// Otherwise the bottom of the words could be cut off.
function setPinned() {
  const headerHeight = pageHeader.offsetHeight;
  const space = window.innerHeight - headerHeight;
  showcase.style.setProperty("--header", headerHeight + "px");

  showcase.classList.add("pinned"); // Measure at the size used when pinned.
  const everythingFits = Array.from(showcaseItems).every((item) => {
    const photo = item.querySelector("img").offsetHeight;
    const words = item.querySelector(".panel-text").offsetHeight;
    return photo + words + 50 <= space;
  });
  showcase.classList.toggle("pinned", everythingFits && !prefersStill.matches);
  movePhotos();
}

function movePhotos() {
  waiting = false;
  const start = window.innerHeight; // The item is just coming into view.
  const end = showcase.classList.contains("pinned") ? pageHeader.offsetHeight : start * 0.3;

  showcaseItems.forEach((item) => {
    // 1 when the item comes into view, 0 once the photo is in the centre.
    const away = (item.getBoundingClientRect().top - end) / (start - end);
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
window.addEventListener("resize", setPinned);
prefersStill.addEventListener("change", setPinned);
document.fonts.ready.then(setPinned); // Measure again once the heading font has loaded.
setPinned();
