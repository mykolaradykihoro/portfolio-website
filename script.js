const API_BASE_URL = "http://localhost:3000";
const PROJECTS_FILE = "projects.json";

const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");
const submitButton = document.querySelector("#submit-button");
const themeButton = document.querySelector("#theme-toggle");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const projectsGrid = document.querySelector("#projects-grid");
const apiStatus = document.querySelector("#api-status");

const staticProjects = [
  { id: 1, title: "Портфоліо-лендинг", category: "web", categoryLabel: "Веб", tags: ["HTML", "CSS"], description: "Семантична сторінка з адаптивною сіткою та перемиканням теми.", image: "assets/project-web.svg", alt: "Абстрактна ілюстрація вебсторінки" },
  { id: 2, title: "Дизайн-система", category: "design", categoryLabel: "Дизайн", tags: ["Figma", "UI"], description: "Wireframe, компоненти, типографіка та кольорові токени.", image: "assets/project-design.svg", alt: "Абстрактна ілюстрація дизайн-системи" },
  { id: 3, title: "Інтерактивні картки", category: "app", categoryLabel: "Застосунок", tags: ["React", "API"], description: "Компонентний інтерфейс із фільтрами, лічильниками та запитами.", image: "assets/project-react.svg", alt: "Абстрактна ілюстрація карток інтерфейсу" }
];

let activeFilter = "all";
let projects = [...staticProjects];

function setFormMessage(message, isError = false) {
  formMessage.textContent = message;
  formMessage.classList.toggle("is-error", isError);
}

function setTheme(isDark) {
  document.body.classList.toggle("dark-theme", isDark);
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeButton.setAttribute("aria-label", isDark ? "Увімкнути світлу тему" : "Увімкнути темну тему");
  themeButton.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
  try { localStorage.setItem("portfolio-theme", isDark ? "dark" : "light"); } catch (error) { console.info("Збереження теми недоступне в цьому режимі.", error); }
}

function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card";
  article.dataset.category = project.category || "web";

  const image = document.createElement("img");
  image.src = project.image || "assets/project-web.svg";
  image.alt = project.alt || `Ілюстрація проєкту «${project.title}»`;
  image.width = 640;
  image.height = 360;
  image.loading = "lazy";

  const content = document.createElement("div");
  content.className = "project-card-content";
  const tags = document.createElement("div");
  tags.className = "project-tags";
  (project.tags || []).forEach((tag) => {
    const badge = document.createElement("span");
    badge.textContent = tag;
    tags.append(badge);
  });

  const title = document.createElement("h3");
  title.textContent = project.title;
  const description = document.createElement("p");
  description.textContent = project.description;
  const footer = document.createElement("div");
  footer.className = "project-card-footer";
  const category = document.createElement("span");
  category.textContent = `${String(project.id).padStart(2, "0")} / ${project.categoryLabel || "Проєкт"}`;
  const like = document.createElement("button");
  like.type = "button";
  like.className = "like-button";
  like.setAttribute("aria-pressed", "false");
  like.setAttribute("aria-label", `Вподобати ${project.title}`);
  like.textContent = "♡ 0";
  like.addEventListener("click", () => {
    const liked = like.getAttribute("aria-pressed") === "true";
    const count = Number(like.textContent.replace(/\D/g, "")) || 0;
    like.setAttribute("aria-pressed", String(!liked));
    like.textContent = `${liked ? "♡" : "♥"} ${count + (liked ? -1 : 1)}`;
  });
  footer.append(category, like);
  content.append(tags, title, description, footer);
  article.append(image, content);
  return article;
}

function renderProjects() {
  const filtered = projects.filter((project) => activeFilter === "all" || project.category === activeFilter);
  projectsGrid.replaceChildren(...filtered.map(createProjectCard));
}

async function loadProjects() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/projects`, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error(`API відповів зі статусом ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new TypeError("API має повернути масив проєктів.");
    projects = data;
    apiStatus.textContent = "Проєкти завантажено з локального Express API.";
  } catch (apiError) {
    console.info("Локальний API недоступний; використовується файл projects.json.", apiError);
    try {
      const response = await fetch(PROJECTS_FILE);
      if (!response.ok) throw new Error(`Не вдалося завантажити projects.json: ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new TypeError("Файл projects.json має містити масив.");
      projects = data;
      apiStatus.textContent = "Локальний API недоступний. Показано дані з projects.json.";
    } catch (fileError) {
      console.warn("Не вдалося завантажити перелік проєктів.", fileError);
      projects = [...staticProjects];
      apiStatus.textContent = "Показано вбудовану демонстраційну добірку.";
    }
  }
  renderProjects();
}

async function sendContact(data) {
  const localResponse = await fetch(`${API_BASE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data)
  });
  if (!localResponse.ok) throw new Error(`Локальний API відповів зі статусом ${localResponse.status}`);
  return { ...(await localResponse.json()), mode: "local" };
}

async function submitContact(event) {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const data = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    message: String(formData.get("message") || "").trim()
  };

  if (data.name.length < 2) { setFormMessage("Введіть ім’я (не менше двох символів).", true); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { setFormMessage("Перевірте формат електронної пошти.", true); return; }
  if (data.message.length < 8) { setFormMessage("Повідомлення має містити щонайменше 8 символів.", true); return; }

  submitButton.disabled = true;
  submitButton.textContent = "Надсилання…";
  setFormMessage("");
  try {
    const result = await sendContact(data);
    setFormMessage(result.message || "Повідомлення прийнято локальним API.");
    contactForm.reset();
  } catch (localError) {
    console.info("Використовується демонстраційний JSONPlaceholder POST.", localError);
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=UTF-8" },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error(`Сервіс відповів зі статусом ${response.status}`);
      const result = await response.json();
      setFormMessage(`Демонстраційний POST виконано (id: ${result.id}). Повідомлення не зберігається на сервері.`);
      contactForm.reset();
    } catch (remoteError) {
      console.error("Не вдалося надіслати форму.", remoteError);
      setFormMessage("Не вдалося виконати запит. Перевірте підключення або запустіть локальний API.", true);
    }
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Надіслати повідомлення <span aria-hidden="true">↗</span>';
  }
}

function initializeTheme() {
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("portfolio-theme") || "light"; } catch (error) { console.info("LocalStorage недоступний.", error); }
  setTheme(savedTheme === "dark");
}

function initializeEvents() {
  themeButton.addEventListener("click", () => setTheme(!document.body.classList.contains("dark-theme")));
  contactForm.addEventListener("submit", submitContact);
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      renderProjects();
    });
  });
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

function initializePage() {
  document.querySelector("#current-year").textContent = String(new Date().getFullYear());
  initializeTheme();
  initializeEvents();
  loadProjects();

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch((error) => console.warn("Service Worker не зареєстровано:", error)));
  }
}

initializePage();
