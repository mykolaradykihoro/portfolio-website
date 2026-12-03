# Початок роботи — GitHub та запуск портфоліо

## 1. Створення репозиторію

1. Увійти до GitHub і натиснути **New repository**.
2. Ввести назву `portfolio-website` та вибрати **Public**.
3. Не створювати на GitHub додаткові README, `.gitignore` або LICENSE — ці файли вже є у завантаженому проєкті.
4. Розпакувати `Portfolio_Website_GitHub.zip` і відкрити папку `portfolio-website` у терміналі.

## 2. Два перші коміти для практичної №1

Команди виконуються в корені папки `portfolio-website`:

```bash
git init
git branch -M main
git add index.html
git commit -m "Create portfolio homepage"
git add README.md
git commit -m "Document portfolio project"
```

Після цього під’єднати віддалений репозиторій (USERNAME замінити на власний логін GitHub):

```bash
git remote add origin https://github.com/USERNAME/portfolio-website.git
git push -u origin main
```

Інші файли проєкту вже присутні в робочій папці; додавати їх до Git можна в межах наступних практичних робіт:

```bash
git add .
git commit -m "Add remaining portfolio project files"
git push
```

## 3. Запуск основного сайту

Відкрити `index.html` через VS Code Live Server або виконати `npx serve .`. Для звичайної перевірки HTML/CSS/JavaScript сервер Node не обов’язковий. Коли Express API не запущено, список проєктів завантажується з `projects.json`.

## 4. Запуск Express API

Потрібен Node.js 20+:

```bash
cd server
npm install
npm start
```

Повернутися в корінь проєкту та відкрити сайт через Live Server. API адресу `http://localhost:3000/api/projects` можна перевірити у браузері.

## 5. Запуск React і Tailwind

Окремі застосунки розташовані у `react-app/` і `tailwind-demo/`:

```bash
cd react-app
npm install
npm run dev
```

```bash
cd tailwind-demo
npm install
npm run dev
```

## 6. Що потрібно виконати у власному обліковому записі

- Створити GitHub-репозиторій і зробити справжні коміти/push.
- Відкрити Figma-файли та перевірити доступ: [основний Figma-файл](https://www.figma.com/design/Y2xYeaRXON4gTyf2n90aaF) та [moodboard](https://www.figma.com/design/DBzDvR3sRTKydsJI0cjgGC).
- Імпортувати у Figma чотири растрові зображення з `assets/moodboard-*.png` або `.jpg`, якщо потрібні саме окремі AI-зображення у мудборді.
- Виконати реальні аудити Lighthouse, тестування та деплой; внести фактичні показники, URL і статуси у `docs/LIGHTHOUSE.md` та `docs/TESTING.md`.
- Замінити червоні screenshot placeholders у звітах власними знімками екрана.

## 7. Важливо щодо деплою

Коренева версія — статичний сайт. Для Vercel/Netlify обрати корінь репозиторію, без build-команди та з output directory `.`. React і Tailwind збираються окремо через `npm run build` і створюють `dist/`. Express API не розгортається разом зі статичним сайтом; для нього потрібен окремий Node.js hosting.
