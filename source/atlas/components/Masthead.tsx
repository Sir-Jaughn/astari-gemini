export default function Masthead() {
  return (
    <div className="mast">
      <div>
        <div className="eyebrow">ASTARI GEMINI / STELLAR CARTOGRAPHY</div>
        <h1>
          Galaxy Atlas<span className="title-dot">.</span>
        </h1>
        <p className="mast-subtitle">Every journey begins with a coordinate.</p>
      </div>
      <div className="search">
        <span className="search-glyph" aria-hidden="true">
          ⌕
        </span>
        <input
          id="search"
          type="search"
          autoComplete="off"
          aria-label="Search the atlas"
          placeholder="Find a system or world…"
        />
        <div id="results" className="results" />
      </div>
    </div>
  );
}
