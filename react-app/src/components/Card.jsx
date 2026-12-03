import { useState } from "react";

export default function Card({ title, text, category, image }) {
  const [likes, setLikes] = useState(0);

  return (
    <article className="react-card">
      <img src={image} alt={`Ілюстрація: ${title}`} width="640" height="360" loading="lazy" />
      <div className="react-card-body">
        <span className="react-tag">{category}</span>
        <h3>{title}</h3>
        <p>{text}</p>
        <button className="react-button" type="button" onClick={() => setLikes((current) => current + 1)}>
          ♡ Вподобати · {likes}
        </button>
      </div>
    </article>
  );
}
