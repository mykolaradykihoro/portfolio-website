import "./style.css";

const featureCards = document.querySelectorAll("#features article");
featureCards.forEach((card) => {
  card.addEventListener("mouseenter", () => card.classList.add("-translate-y-1"));
  card.addEventListener("mouseleave", () => card.classList.remove("-translate-y-1"));
});
