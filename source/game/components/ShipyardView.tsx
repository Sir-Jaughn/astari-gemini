export default function ShipyardView() {
  return (
    <section
      id={"shipyard-view"}
      className={"tool-view"}
      aria-label={"Shipyard"}
      hidden
    >
      <div className="tool-heading">
        <div>
          <p className="eyebrow">FLEET OPERATIONS</p>
          <h1>Shipyard</h1>
          <p className="page-description">
            Design, outfit, and maintain your fleet.
          </p>
        </div>
      </div>
      <div id={"shipyard-mount"}></div>
    </section>
  );
}
