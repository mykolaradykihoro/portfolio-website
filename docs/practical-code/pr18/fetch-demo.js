// Практична робота №18: приклад GET та POST із Fetch API.
const postsContainer = document.querySelector("#posts-container");
const contactForm = document.querySelector("#contact-form");
const submitButton = document.querySelector("#submit-button");
const statusMessage = document.querySelector("#api-message");

async function loadPosts() {
  postsContainer.textContent = "Завантаження...";
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const posts = await response.json();
    postsContainer.replaceChildren();

    posts.forEach((post) => {
      const article = document.createElement("article");
      const heading = document.createElement("h3");
      const paragraph = document.createElement("p");
      heading.textContent = post.title;
      paragraph.textContent = post.body;
      article.append(heading, paragraph);
      postsContainer.append(article);
    });
  } catch (error) {
    console.error("Помилка GET-запиту:", error);
    postsContainer.textContent = "Не вдалося завантажити записи. Спробуйте пізніше.";
  }
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  submitButton.disabled = true;
  statusMessage.textContent = "Надсилання...";
  const formData = new FormData(contactForm);
  const payload = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    message: String(formData.get("message") || "").trim()
  };

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const result = await response.json();
    statusMessage.textContent = `Демонстраційний запис створено з id ${result.id}.`;
    contactForm.reset();
  } catch (error) {
    console.error("Помилка POST-запиту:", error);
    statusMessage.textContent = "Не вдалося надіслати дані. Перевірте мережу.";
  } finally {
    submitButton.disabled = false;
  }
});

loadPosts();
