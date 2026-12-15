const menuButton = document.querySelector("#menuButton");
const mobileNav = document.querySelector("#mobileNav");

function setMenuOpen(isOpen) {
  mobileNav.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  menuButton.textContent = isOpen ? "×" : "☰";
}

function initializeMenu() {
  menuButton.addEventListener("click", () => setMenuOpen(!mobileNav.classList.contains("open")));
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });
}

function revealEntry(entry) {
  if (!entry.isIntersecting) return;
  entry.target.classList.add("visible");
  revealObserver.unobserve(entry.target);
}

function initializeReveals() {
  const elements = document.querySelectorAll(".reveal");
  if (!revealObserver) {
    elements.forEach((element) => element.classList.add("visible"));
    return;
  }
  elements.forEach((element) => revealObserver.observe(element));
}

const revealObserver = typeof IntersectionObserver === "function"
  ? new IntersectionObserver((entries) => entries.forEach(revealEntry), { threshold: 0.12 })
  : null;

initializeMenu();
initializeReveals();
