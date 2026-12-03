export default function Header({ darkTheme, onThemeToggle }) {
  return (
    <header className="react-header">
      <a className="react-brand" href="#top">MR<span>.</span></a>
      <nav aria-label="Навігація React-проєкту">
        <a href="#projects">Проєкти</a>
        <a href="#hello">Вітання</a>
      </nav>
      <button className="react-button secondary" type="button" onClick={onThemeToggle} aria-pressed={darkTheme}>
        {darkTheme ? "Світла тема" : "Темна тема"}
      </button>
    </header>
  );
}
