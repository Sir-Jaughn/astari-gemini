export default function AtlasControls() {
  return (
    <div className="controls">
      <label className="gal-pick">
        Galaxy
        <select aria-label="Choose galaxy" id="galaxy-select">
          <option value="0">Astari Gemini</option>
          <option value="1">Ilyon Cloud</option>
          <option value="2">Vesper Crown</option>
        </select>
      </label>
      <div className="chart-shortcuts">
        <button className="layer" data-act="skyindex" data-v="0">
          Deep sky
        </button>
        <button className="layer" data-act="void" data-v="0">
          The Void
        </button>
        <button className="layer" data-act="gangs" data-v="0">
          Syndicates
        </button>
      </div>
      <button className="layer" hidden id="layer" />
      <div className="view-switch">
        <button
          type="button"
          id="depth-view"
          className="layer"
          aria-pressed="false"
          title="Explore stars and planets in a rotatable 3D view"
        >
          3D view
        </button>
        <button
          type="button"
          id="map-style"
          className="layer"
          aria-pressed="false"
          title="Switch between star symbols and miniature orbital systems"
        >
          System icons
        </button>
      </div>
      <span id="orbit-motion" className="orbit-status" role="status" hidden>
        Orbits live
      </span>
      <button id="backchart" className="layer" hidden>
        Back to sector
      </button>
      <div className="zoom-controls">
        <button id="minus" aria-label="Zoom out">
          −
        </button>
        <span id="zoom-level" className="zoom-level" aria-live="polite">
          100%
        </span>
        <button id="plus" aria-label="Zoom in">
          +
        </button>
        <button id="fit" aria-label="Fit map">
          Fit
        </button>
      </div>
    </div>
  );
}
