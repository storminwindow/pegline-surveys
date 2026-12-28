// ---------- Services and About us: photo and words drift together as you scroll ----------
// This file works out how far apart they should be. style.css does the moving.
const services = Array.from(document.querySelectorAll(".showcase li, .projects li"));
const closest = services.map(() => 1); // 1 is far apart, 0 is together.
let waiting = false;

function drift() {
  waiting = false;
  const screenHeight = window.innerHeight;

  services.forEach((service, i) => {
    const box = service.getBoundingClientRect();
    const start = screenHeight;                         // Just coming into view.
    const end = screenHeight * 0.55 - box.height / 2;   // Near the middle of the screen.
    const apart = Math.min(1, Math.max(0, (box.top - end) / (start - end)));

    // Only ever move closer. Scrolling back up won't pull them apart again.
    closest[i] = Math.min(closest[i], apart);
    service.style.setProperty("--apart", closest[i].toFixed(3));
  });
}

// Scrolling fires very often, so only update once per screen refresh.
function queueDrift() {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(drift);
}

window.addEventListener("scroll", queueDrift, { passive: true });
window.addEventListener("resize", queueDrift);
drift();
