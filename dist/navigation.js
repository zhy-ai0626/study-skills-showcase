// The full navigation stays visible without JavaScript.
const menuButton = document.querySelector(".menu-button");
const siteMenu = document.getElementById("site-menu");
menuButton.hidden = false;

function toggleMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  siteMenu.classList.toggle("is-open", open);
}

menuButton.addEventListener("click", () => toggleMenu(!siteMenu.classList.contains("is-open")));
document.addEventListener("click", (event) => {
  if (!menuButton.contains(event.target)) toggleMenu(false);
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest(".header-inner")) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteMenu.classList.contains("is-open")) {
    toggleMenu(false);
    menuButton.focus();
  }
});
