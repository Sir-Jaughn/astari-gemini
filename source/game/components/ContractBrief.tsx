export default function ContractBrief() {
  return (
    <dialog id={"contract-brief"}>
      <div className={"contract-section-head"}>
        <h2>{"Mission briefing"}</h2>
        <button id={"contract-brief-close"} type={"button"}>
          {"Close"}
        </button>
      </div>
      <div id={"contract-brief-body"}></div>
    </dialog>
  );
}
