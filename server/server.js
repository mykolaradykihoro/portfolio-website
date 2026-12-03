import express from "express";
import cors from "cors";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectsPath = path.join(__dirname, "data", "projects.json");

app.use(cors({ origin: true }));
app.use(express.json({ limit: "20kb" }));

async function getProjects() {
  const json = await readFile(projectsPath, "utf8");
  return JSON.parse(json);
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "portfolio-api" });
});

app.get("/api/projects", async (_req, res, next) => {
  try {
    res.json(await getProjects());
  } catch (error) {
    next(error);
  }
});

app.get("/api/projects/:id", async (req, res, next) => {
  try {
    const projects = await getProjects();
    const project = projects.find((item) => item.id === Number(req.params.id));
    if (!project) return res.status(404).json({ message: "Проєкт не знайдено." });
    return res.json(project);
  } catch (error) {
    return next(error);
  }
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body ?? {};
  if (typeof name !== "string" || name.trim().length < 2) {
    return res.status(400).json({ ok: false, message: "Вкажіть ім’я (не менше двох символів)." });
  }
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ ok: false, message: "Перевірте формат електронної пошти." });
  }
  if (typeof message !== "string" || message.trim().length < 8) {
    return res.status(400).json({ ok: false, message: "Повідомлення має містити щонайменше 8 символів." });
  }

  console.log(`Нове демонстраційне звернення: ${name.trim()} <${email.trim()}>`);
  return res.status(201).json({ ok: true, message: "Повідомлення прийнято демонстраційним API." });
});

app.use((error, _req, res, _next) => {
  console.error("Помилка API:", error);
  res.status(500).json({ ok: false, message: "Внутрішня помилка сервера." });
});

app.listen(PORT, () => {
  console.log(`Portfolio API запущено: http://localhost:${PORT}`);
});
