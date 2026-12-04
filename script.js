const header = document.querySelector(".header");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 50);
}

window.addEventListener("scroll", updateHeader);
updateHeader();
