// ---------- Home and top of About us: fade and drop in, and count up the years ----------
// style.css does the fading and dropping. This file decides when each part starts.
const parts = document.querySelectorAll(".trust li, .statement > *, .jobs-head, .jobs, .more, #work + .next .wrap > *, .intro > *");
const years = document.querySelector(".count");
const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Count from 1 up to the number written in index.html.
function countUp() {
  const target = Number(years.textContent);
  const length = 1800; // How long the count takes, in milliseconds. 1000 is one second.
  let began;

  function tick(now) {
    began = began ?? now;
    const done = Math.min(1, (now - began) / length);
    years.textContent = Math.round(1 + (target - 1) * done);
    if (done < 1) requestAnimationFrame(tick);
  }
  years.textContent = 1;
  requestAnimationFrame(tick);
}

// Anyone who has turned animations off sees everything straight away.
if (!lessMotion) {
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const alreadyPassed = entry.boundingClientRect.top < 0;
      if (!entry.isIntersecting && !alreadyPassed) return;
      entry.target.classList.add("landed");
      if (entry.target.contains(years)) countUp();
      watcher.unobserve(entry.target); // Once only, until the page is reloaded.
    });
  }, { threshold: 0.15 });

  parts.forEach((part) => {
    part.classList.add("drop");
    watcher.observe(part);
  });
}
