// ---------- Phone menu ----------
// The menu starts open in the HTML, so it still works if JavaScript is off.
const menu = document.querySelector("#menu");
const menuButton = document.querySelector(".menu-button");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.hidden = false;
setMenu(false);
menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});
