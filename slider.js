// ---------- Home page: drag across the completed work ----------
// Touch screens and trackpads can already scroll the row. This adds mouse dragging and the arrow buttons.
const row = document.querySelector(".jobs");
const arrows = document.querySelector(".arrows");
const [back, forward] = arrows.querySelectorAll("button");
const stillness = window.matchMedia("(prefers-reduced-motion: reduce)");

arrows.hidden = false; // The arrows need this file, so they stay hidden without it.

// How far it is from the start of one project to the start of the next.
function step() {
  return row.children[1].offsetLeft - row.children[0].offsetLeft;
}

function goTo(number) {
  const last = row.scrollWidth - row.clientWidth;
  const left = Math.min(last, Math.max(0, number * step()));
  row.scrollTo({ left: left, behavior: stillness.matches ? "auto" : "smooth" });
}

// ---------- Arrows ----------
back.addEventListener("click", () => goTo(Math.round(row.scrollLeft / step()) - 1));
forward.addEventListener("click", () => goTo(Math.round(row.scrollLeft / step()) + 1));

// Fade an arrow when there's nothing more that way.
function updateArrows() {
  const last = row.scrollWidth - row.clientWidth;
  back.setAttribute("aria-disabled", row.scrollLeft < 4);
  forward.setAttribute("aria-disabled", row.scrollLeft > last - 4);
}
row.addEventListener("scroll", updateArrows, { passive: true });
window.addEventListener("resize", updateArrows);
updateArrows();

// ---------- Grab and drag with the mouse ----------
let grabbedAt = null; // Where the mouse was when it grabbed the row. Empty when not dragging.
let scrolledAt = 0;
let settle;

row.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "mouse" || event.button !== 0) return;
  clearTimeout(settle);
  grabbedAt = event.clientX;
  scrolledAt = row.scrollLeft;
  row.setPointerCapture(event.pointerId); // Keep dragging even if the mouse leaves the row.
  row.classList.add("dragging");
});

row.addEventListener("pointermove", (event) => {
  if (grabbedAt === null) return;
  row.scrollLeft = scrolledAt - (event.clientX - grabbedAt);
});

function letGo() {
  if (grabbedAt === null) return;
  grabbedAt = null;

  // Settle on a whole project. A short drag is enough to move on to the next one.
  const moved = row.scrollLeft - scrolledAt;
  const place = row.scrollLeft / step();
  if (Math.abs(moved) < 40) goTo(Math.round(place));
  else goTo(moved > 0 ? Math.ceil(place - 0.1) : Math.floor(place + 0.1));

  settle = setTimeout(() => row.classList.remove("dragging"), 600);
}
row.addEventListener("pointerup", letGo);
row.addEventListener("pointercancel", letGo);
