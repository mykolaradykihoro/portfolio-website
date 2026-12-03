# Портфоліо Миколи Радика

Навчальний наскрізний вебпроєкт для практичних робіт з дисципліни **«Web-технології та Web-дизайн»**. Репозиторій розвивається послідовно: від семантичної HTML-сторінки та адаптивного CSS до JavaScript, React, Tailwind CSS, Express API, оптимізації, тестування та PWA.

## Посилання

- **GitHub:** додати URL після створення/публікації репозиторію.
- **Опублікований сайт:** додати URL після деплою на Vercel або Netlify.
- **Figma (№10–12):** [Portfolio Website — Практичні 10–13](https://www.figma.com/design/Y2xYeaRXON4gTyf2n90aaF).
- **Figma Moodboard (№13):** [Portfolio Website — Moodboard](https://www.figma.com/design/DBzDvR3sRTKydsJI0cjgGC)

## Структура репозиторію

```text
portfolio-website/
├── index.html              # основна HTML/CSS/JS версія портфоліо
├── style.css               # стилі, Flexbox, Grid, адаптивність і теми
├── script.js               # DOM, події, фільтри, форма, Fetch та PWA
├── projects.json           # локальні дані проєктів
├── manifest.json           # PWA manifest
├── sw.js                   # service worker
├── assets/                 # SVG-ілюстрації та іконки
├── docs/                   # AI-NOTES, тести, Lighthouse, Figma
├── react-app/              # окремий React-застосунок на Vite
├── tailwind-demo/          # демонстраційна секція з Tailwind CSS
└── server/                 # Express API для GET/POST
```

## Запуск основного сайту

1. Відкрити папку репозиторію у VS Code.
2. Запустити локальний сервер, наприклад розширенням Live Server, або командою `npx serve .`.
3. Відкрити адресу, яку покаже локальний сервер.
4. Без запущеного Express API сайт використовує `projects.json`; форма спробує демонстраційний POST на JSONPlaceholder. Для повного локального API запустити сервер з наступного розділу.

## Запуск Express API

Потрібен Node.js 20 або новіший.

```bash
cd server
npm install
npm start
```

API працює на `http://localhost:3000`:

- `GET /api/projects` — повертає масив навчальних проєктів.
- `GET /api/projects/:id` — повертає один проєкт або 404.
- `POST /api/contact` — приймає дані форми та повертає підтвердження; у демонстраційній версії дані не зберігаються у базі.
- `GET /api/health` — перевірка стану сервера.

Коли API недоступний, фронтенд переходить до локального `projects.json` і повідомляє про режим роботи. Не надсилайте через демонстраційну форму паролі чи конфіденційні дані.

## Запуск React-застосунку

```bash
cd react-app
npm install
npm run dev
```

Для production-збірки: `npm run build`. Результат з’явиться в `react-app/dist/`.

## Запуск Tailwind CSS demo

```bash
cd tailwind-demo
npm install
npm run dev
```

Збірка: `npm run build`. Практична робота №17 передбачає окрему Git-гілку `feature/tailwind`; рекомендовані команди наведені нижче.

## Робочий процес Git для практичної №17

Виконувати лише після створення репозиторію та першої HTML/CSS-версії:

```bash
git switch -c feature/tailwind
# внести та перевірити зміни в tailwind-demo/
git add tailwind-demo
git commit -m "Add Tailwind CSS section"
git push -u origin feature/tailwind
git switch main
git merge feature/tailwind
git push origin main
```

## Технології

HTML5, CSS3 (custom properties, Flexbox, Grid, media queries), JavaScript (DOM, events, Fetch API), Figma, Tailwind CSS, React, Vite, Node.js, Express, PWA, Service Worker.

## Документація

- `CONCEPT.md` — концепція, цільова аудиторія та секції.
- `docs/FIGMA.md` — опис двох пов’язаних Figma-файлів.
- `docs/practical-code/` — повні короткі зразки коду для ранніх етапів (#1–9, #14–15, #18–19), щоб звіти відповідали поступовій розробці.
- `docs/AI-PROMPTS.md` — промпт, окремі візуальні напрями та критична оцінка moodboard.
- `docs/AI-NOTES.md` — журнал використання AI-інструментів; персональні результати перевірки потрібно доповнити.
- `docs/LIGHTHOUSE.md` — таблиці метрик «до/після» для власних аудитів.
- `docs/TESTING.md` — тест-кейси та журнал дефектів для фактичного тестування.

## Ліцензія

Навчальний приклад. У разі публікації для повторного використання можна додати ліцензію MIT після перевірки прав на всі ресурси.
