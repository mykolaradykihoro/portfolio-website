import Header from "./components/Header.jsx";
import Card from "./components/Card.jsx";
import Footer from "./components/Footer.jsx";

const projects = [
  { id: 1, title: "Портфоліо-лендинг", text: "Семантична HTML-сторінка та адаптивна верстка.", category: "Веб" },
  { id: 2, title: "Дизайн-система", text: "Компоненти, кольори та типографіка у Figma.", category: "Дизайн" },
  { id: 3, title: "Інтерактивні картки", text: "Демонстрація карток навчальних проєктів.", category: "Застосунок" }
];

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <section className="hero">
          <p>ПРАКТИЧНА РОБОТА · REACT</p>
          <h1>Навчальні проєкти</h1>
        </section>
        <section className="cards-grid" aria-label="Картки проєктів">
          {projects.map((project) => (
            <Card key={project.id} title={project.title} text={project.text} category={project.category} />
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
