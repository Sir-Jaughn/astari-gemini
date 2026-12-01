import Icon from "../../shared/Icon";
export default function CharactersView() {
  return (
    <section
      id="characters-view"
      className="tool-view"
      aria-labelledby="characters-title"
      hidden
    >
      <div className="tool-heading">
        <div>
          <p className="eyebrow">PERSONNEL</p>
          <h1 id="characters-title">Character sheets</h1>
          <p className="page-description">
            Your crew, their stories, and everything they carry.
          </p>
        </div>
        <div className="sheet-tools">
          <button type="button" className="button small" id="import-button">
            <Icon name="upload" size={15} />
            Import
          </button>
          <details className="export-menu">
            <summary>
              <Icon name="download" size={15} />
              Export & backup
              <Icon name="chevron" size={12} />
            </summary>
            <div className="export-menu-content">
              <label className="check">
                <input type="checkbox" id="include-art" />
                Include artwork in JSON
              </label>
              <button type="button" id="export-button" disabled>
                Export JSON
              </button>
              <button id="sheet-pdf" type="button">
                Download PDF
              </button>
            </div>
          </details>
          <input
            type="file"
            id="import-input"
            accept=".json,application/json"
            hidden
          />
        </div>
      </div>
      <div className="sheet-grid">
        <aside className="panel profiles" aria-label="Saved characters">
          <div className="roster-heading">
            <h2>Your roster</h2>
            <span className="section-tag">PERSONNEL</span>
          </div>
          <div className="profile-add">
            <button type="button" id="new-crew" className="button">
              <Icon name="plus" size={16} />
              New Operator
            </button>
            <button type="button" id="new-ai" className="button">
              <Icon name="plus" size={16} />
              New AI
            </button>
            <button type="button" id="new-overseer" className="button">
              <Icon name="plus" size={16} />
              New Overseer
            </button>
          </div>
          <div id="profiles" className="profile-list" />
          <details className="starter-profiles">
            <summary>
              Try a starter profile
              <Icon name="chevron" size={12} />
            </summary>
            <div className="sample-actions">
              <button type="button" className="link-button" id="load-lio">
                Load Lio
              </button>
              <button type="button" className="link-button" id="load-mica">
                Load Mica
              </button>
            </div>
          </details>
          <p className="hint" id="storage-status">
            Characters save in this browser.
          </p>
        </aside>
        <section
          className="panel sheet-panel"
          id="sheet-panel"
          aria-label="Character sheet"
        >
          <div id="sheet-content">
            <div className="empty-state">
              <div className="empty-mark">
                <Icon name="crew" size={32} />
              </div>
              <span className="empty-kicker">PERSONNEL ARCHIVE</span>
              <h2>A new story starts here</h2>
              <p>
                Build an Operator, an AI, or an Overseer. Your character,
                equipment and progression will live in this workspace.
              </p>
            </div>
          </div>
        </section>
      </div>
      <p id="sheet-status" className="tool-status" role="status" />
    </section>
  );
}
