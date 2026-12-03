export default function Card({ title, text, category }) {
  return (
    <article className="project-card">
      <span className="category-tag">{category}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </article>
  );
}
