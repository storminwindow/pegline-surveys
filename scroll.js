// ---------- Services: slide each one in the first time you reach it ----------
// This file only decides when. The movement itself is in style.css.
const showcase = document.querySelector(".showcase");
const prefersStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// If someone has asked their device for less movement, leave everything in place.
if (!prefersStill) {
  showcase.classList.add("ready");

  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const alreadyPassed = entry.boundingClientRect.top < 0;
      if (!entry.isIntersecting && !alreadyPassed) return;
      entry.target.classList.add("arrived");
      watcher.unobserve(entry.target); // Only once, so it stays put.
    });
  }, { threshold: 0.25 }); // Start when a quarter of the service is on the screen.

  showcase.querySelectorAll("li").forEach((item) => watcher.observe(item));
}
