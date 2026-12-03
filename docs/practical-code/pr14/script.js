// Практична робота №14: базова робота з DOM.
const pageTitle = document.querySelector("#intro-title");
const skillItems = document.querySelectorAll("#skills li");
const currentYear = document.querySelector("#current-year");

console.log("DOM сторінки портфоліо завантажено.");
console.log("Знайдено елементів навичок:", skillItems.length);

if (pageTitle) {
  pageTitle.textContent = "Привіт, я Микола — веброзробник-початківець";
  pageTitle.classList.add("is-ready");
}

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

skillItems.forEach((item) => {
  item.classList.add("skill-item");
});
