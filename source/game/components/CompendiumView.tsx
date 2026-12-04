export default function CompendiumView() {
  return <section id="compendium-view" className="tool-view" aria-labelledby="compendium-title" hidden>
    <header className="archive-header"><div><p className="eyebrow">OSIRIS / GALACTIC INFORMATION ARCHIVE</p><h1 id="compendium-title">Compendium</h1><p>Knowledge for your next move.</p></div><div className="archive-header-actions"><button type="button" data-archive-action="home">Archive home</button><button type="button" data-archive-action="browse">Browse all</button><button type="button" id="archive-manage" hidden>Manage archive</button></div></header>
    <div className="archive-search-row"><label>Search the archive<input id="compendium-search" type="search" placeholder="Names, effects, requirements, skills or tags" autoComplete="off" /></label><span id="archive-total"/><div className="archive-shortcuts"><button type="button" data-shortcut="Medical">Field medicine</button><button type="button" data-shortcut="ability">Operator abilities</button><button type="button" data-shortcut="program">AI programs</button></div></div>
    <nav className="archive-mobile-tabs" aria-label="Archive panels"><button type="button" data-archive-panel="navigation">Collections</button><button type="button" data-archive-panel="browser" aria-pressed="true">Browse</button><button type="button" data-archive-panel="preview">Entry details</button></nav>
    <div className="archive-workbench" data-panel="browser">
      <aside className="archive-navigation" aria-label="Archive navigation"><div className="archive-panel-heading"><span>COLLECTIONS</span><button type="button" data-archive-action="collapse-navigation" aria-label="Collapse navigation">‹</button></div><nav id="collection-list" aria-label="Compendium shelves"/><div id="archive-personal-nav"/></aside>
      <div className="archive-browser" aria-label="Collection browser">
        <div className="archive-browser-heading"><div><small>ARCHIVE INDEX</small><h2 id="archive-active">All entries</h2></div><div className="archive-view-buttons" aria-label="View mode"><button type="button" data-archive-view="grid">Grid</button><button type="button" data-archive-view="list">List</button><button type="button" data-archive-view="compact">Compact</button></div></div>
        <details className="archive-filters"><summary>Filters & sorting <span id="archive-filter-summary"/></summary><div className="archive-filter-grid">
          <label>Collection<select id="compendium-category"><option value="">All entries</option></select></label>
          <label>Grade<select id="compendium-grade"><option value="">All grades</option>{['Crude','Regular','Rare','Industrial','Military','Archeo-tech'].map(v=><option key={v}>{v}</option>)}</select></label>
          <label>Department<select id="compendium-department"><option value="">All departments</option></select></label>
          <label>Specification<select id="compendium-facet"><option value="">All specifications</option></select></label>
          <label>Compatibility<select id="archive-compatibility"><option value="">All records</option><option value="selected">Selected character</option><option value="crew">Operators</option><option value="ai">AI</option><option value="ship">Ships</option><option value="overseer">Overseers</option></select></label>
          <label>Maximum level<input id="archive-level" type="number" min="1" max="20" placeholder="Any level"/></label>
          <label>Maximum price (Cr)<input id="archive-price" type="number" min="0" placeholder="Any price"/></label>
          <label>Availability<select id="archive-availability"><option value="">All availability</option><option value="stock">Catalogue stock</option><option value="recovered">Recovered / awarded</option><option value="owned">Owned by selected character</option></select></label>
          <label>Skill situation<select id="compendium-intent"><option value="">Any situation</option>{['Rescue','Investigation','Negotiation','Maneuver','Combat','Systems','Anomalies'].map(v=><option key={v}>{v}</option>)}</select></label>
          <label>Faction<input id="enemy-faction" placeholder="Any faction"/></label><label>Entity type<input id="enemy-kind" placeholder="Any type"/></label>
          <label className="archive-check"><input type="checkbox" id="compendium-native"/>Stock grade only</label>
          <label>Sort by<select id="archive-sort"><option value="name">Alphabetical</option><option value="added">Recently added</option><option value="updated">Recently updated</option><option value="rarity">Rarity</option><option value="damage">Damage</option><option value="defense">Defense</option><option value="level">Required level</option><option value="price">Price</option><option value="views">Most viewed</option></select></label>
        </div></details>
        <div id="archive-active-filters" aria-label="Active filters"/><section id="archive-dashboard" aria-label="Archive dashboard"/>
        <div className="catalog-count-row"><p id="compendium-count" role="status" aria-live="polite"/><button id="catalog-reset" type="button" hidden>Clear filters</button></div>
        <div id="compendium-entries" className="compendium-grid"/>
        <div className="ag-pages"><button type="button" id="library-prev">Previous</button><span id="library-page"/><button type="button" id="market-more">Next</button></div>
        <button id="enemy-book-pdf" type="button" hidden>Download filtered enemies (PDF)</button><p id="enemy-export-status" role="status"/>
        <details id="enemy-rules" hidden><summary>Running an enemy</summary><p>Use the listed attack TN, damage, protection, scale and threat budget. Resolve vehicle and ship damage against Hull, and personal damage against Vitality. Follow the combat rulebook.</p><a href="#combat">Open combat rules</a></details>
      </div>
      <aside className="archive-preview" aria-label="Entry information"><div className="archive-panel-heading"><span>RECORD INSPECTOR</span><button type="button" data-archive-action="collapse-preview" aria-label="Collapse preview">›</button></div><div id="archive-preview-content"><div className="archive-preview-empty"><span>◇</span><h2>Select a record</h2><p>Inspect its effect, requirements, compatibility and related references.</p></div></div></aside>
    </div><div className="archive-compare-tray" id="archive-compare-tray" hidden/><p id="archive-status" role="status"/>
  </section>;
}
