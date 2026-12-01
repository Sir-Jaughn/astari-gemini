export default function ContractMapDialog() {
  return (
    <dialog id={"contract-map-dialog"}>
      <div className={"contract-section-head"}>
        <h2 id={"contract-map-title"}>{"Available missions"}</h2>
        <button type={"button"} id={"contract-map-close"}>
          {"Close"}
        </button>
      </div>
      <div id={"contract-map-list"}></div>
    </dialog>
  );
}
