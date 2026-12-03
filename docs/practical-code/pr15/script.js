// Практична робота №15: події та валідація контактної форми.
const themeButton = document.querySelector("#theme-toggle");
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.textContent = isDark ? "Світла тема" : "Темна тема";
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (name.length < 2) {
      formMessage.textContent = "Введіть ім’я (не менше двох символів).";
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formMessage.textContent = "Перевірте формат електронної пошти.";
      return;
    }
    if (message.length < 8) {
      formMessage.textContent = "Повідомлення має містити щонайменше 8 символів.";
      return;
    }

    formMessage.textContent = `Дякуємо, ${name}! Дані форми перевірено.`;
    contactForm.reset();
  });
}
