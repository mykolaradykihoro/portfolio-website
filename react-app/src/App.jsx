import { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Card from "./components/Card.jsx";
import Footer from "./components/Footer.jsx";

const assetsBase = import.meta.env.BASE_URL;

const projects = [
  { id: 1, title: "Портфоліо-лендинг", text: "Семантична HTML-сторінка з адаптивною сіткою та CSS-темами.", category: "Веб", type: "web", image: `${assetsBase}assets/project-web.svg` },
  { id: 2, title: "Дизайн-система", text: "Wireframe, компоненти, типографіка та кольорові токени.", category: "Дизайн", type: "design", image: `${assetsBase}assets/project-design.svg` },
  { id: 3, title: "Інтерактивні картки", text: "React-компоненти, локальний стан і робота з даними.", category: "Застосунок", type: "app", image: `${assetsBase}assets/project-react.svg` },
  { id: 4, title: "REST API", text: "Отримання та надсилання JSON-даних через Express.", category: "Застосунок", type: "app", image: `${assetsBase}assets/project-api.svg` }
];

export default function App() {
  const [darkTheme, setDarkTheme] = useState(false);
  const [category, setCategory] = useState("all");
  const [name, setName] = useState("");
  const filteredProjects = useMemo(
    () => projects.filter((project) => category === "all" || project.type === category),
    [category]
  );

  return (
    <div className={`react-app ${darkTheme ? "dark" : ""}`} id="top">
      <div className="react-shell">
        <Header darkTheme={darkTheme} onThemeToggle={() => setDarkTheme((value) => !value)} />
        <main>
          <section className="react-hero">
            <p className="react-eyebrow">ПРАКТИЧНА РОБОТА · REACT</p>
            <h1>Портфоліо у форматі компонентів</h1>
            <p>Картки формуються з масиву даних, а інтерактивні елементи використовують локальний стан React.</p>
          </section>
          <section id="projects" className="react-projects">
            <div className="react-section-heading"><div><p className="react-eyebrow">SELECTED WORK</p><h2>Навчальні проєкти</h2></div></div>
            <div className="react-filters" role="group" aria-label="Фільтр карток">
              <button type="button" className={category === "all" ? "selected" : ""} onClick={() => setCategory("all")}>Усі</button>
              <button type="button" className={category === "web" ? "selected" : ""} onClick={() => setCategory("web")}>Веб</button>
              <button type="button" className={category === "design" ? "selected" : ""} onClick={() => setCategory("design")}>Дизайн</button>
              <button type="button" className={category === "app" ? "selected" : ""} onClick={() => setCategory("app")}>Застосунки</button>
            </div>
            <div className="react-grid">
              {filteredProjects.map((project) => <Card key={project.id} {...project} />)}
            </div>
            {filteredProjects.length === 0 && <p>За вибраною категорією проєктів немає.</p>}
          </section>
          <section className="react-hello" id="hello">
            <p className="react-eyebrow">CONTROLLED INPUT</p>
            <h2>Персональне привітання</h2>
            <label htmlFor="visitor-name">Введіть ім’я</label>
            <input id="visitor-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ваше ім’я" />
            <p className="react-greeting" aria-live="polite">{name.trim() ? `Вітаю, ${name.trim()}!` : "Введене ім’я з’явиться тут."}</p>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
